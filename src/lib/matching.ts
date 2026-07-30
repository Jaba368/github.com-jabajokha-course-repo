import { parseStringArray } from "./serializers";
import { timeToMinutes } from "./datetime";
import {
  APPROACH_LABELS,
  LANGUAGE_LABELS,
  SPECIALTY_LABELS,
} from "./constants";
import type { Availability, Psychologist, Questionnaire } from "@prisma/client";

/**
 * Transparent compatibility engine (no AI). Produces a 0–100 score from six
 * weighted dimensions, plus the concrete reasons behind the match so the UI
 * can render a "why we recommended this" card.
 *
 * Weights (must sum to 1):
 *   specialty 0.40 · goals 0.20 · language 0.15 · availability 0.10 ·
 *   budget 0.10 · gender 0.05
 */
export const WEIGHTS = {
  specialty: 0.4,
  goals: 0.2,
  language: 0.15,
  availability: 0.1,
  budget: 0.1,
  gender: 0.05,
} as const;

// Map a therapy goal to the specialties / approaches that tend to support it.
const GOAL_SUPPORT: Record<string, { specialties: string[]; approaches: string[] }> = {
  practical: { specialties: ["workStress", "anxiety"], approaches: ["CBT"] },
  emotions: { specialties: ["depression", "grief"], approaches: ["psychodynamic", "humanistic"] },
  stressReduction: { specialties: ["workStress", "anxiety", "panic"], approaches: ["mindfulness", "CBT"] },
  relationships: { specialties: ["relationship", "family"], approaches: ["systemic"] },
  confidence: { specialties: ["selfEsteem"], approaches: ["ACT", "humanistic"] },
  balance: { specialties: ["workStress", "growth"], approaches: ["mindfulness", "ACT"] },
  talk: { specialties: [], approaches: ["humanistic", "psychodynamic"] },
};

type WithAvailability = Psychologist & {
  availabilities?: Pick<Availability, "dayOfWeek" | "startTime" | "endTime">[];
};

export type MatchReason = { icon: string; text: string };

export type Scored<T> = T & {
  compatibility: number; // 0..100
  matchedSpecialties: string[];
  reasons: MatchReason[];
};

const TIME_BANDS: Record<string, [number, number]> = {
  morning: [6 * 60, 12 * 60],
  afternoon: [12 * 60, 17 * 60],
  evening: [17 * 60, 23 * 60],
};

function coversBand(
  availabilities: WithAvailability["availabilities"],
  band: [number, number],
): boolean {
  if (!availabilities) return false;
  return availabilities.some((a) => {
    const s = timeToMinutes(a.startTime);
    const e = timeToMinutes(a.endTime);
    return s < band[1] && e > band[0];
  });
}

function clamp01(n: number) {
  return Math.max(0, Math.min(1, n));
}

export function scorePsychologists<T extends WithAvailability>(
  psychologists: T[],
  questionnaire: Questionnaire | null,
): Scored<T>[] {
  // No questionnaire yet → rank by rating, expose a soft compatibility.
  if (!questionnaire) {
    return psychologists
      .map((p) => ({
        ...p,
        compatibility: Math.round(60 + p.rating * 6),
        matchedSpecialties: [],
        reasons: [] as MatchReason[],
      }))
      .sort((a, b) => b.compatibility - a.compatibility);
  }

  const concerns = parseStringArray(questionnaire.struggles);
  const patientGoals = parseStringArray(questionnaire.goals);

  return psychologists
    .map((p) => {
      const specialties = parseStringArray(p.specialties);
      const languages = parseStringArray(p.languages);
      const approaches = parseStringArray(p.approaches);
      const reasons: MatchReason[] = [];

      // 1) Specialty overlap
      const matchedSpecialties = specialties.filter((s) => concerns.includes(s));
      const specialtyScore =
        concerns.length === 0
          ? 0.5
          : clamp01(matchedSpecialties.length / concerns.length);
      if (matchedSpecialties.length > 0) {
        reasons.push({
          icon: "target",
          text: `სპეციალიზდება: ${matchedSpecialties
            .map((s) => SPECIALTY_LABELS[s] ?? s)
            .slice(0, 3)
            .join(", ")}`,
        });
      }

      // 2) Therapy goal support
      let goalScore = 0.5;
      if (patientGoals.length > 0) {
        const supported = patientGoals.filter((g) => {
          const map = GOAL_SUPPORT[g];
          if (!map) return false;
          return (
            map.specialties.some((s) => specialties.includes(s)) ||
            map.approaches.some((a) => approaches.includes(a))
          );
        });
        goalScore = clamp01(supported.length / patientGoals.length);
      }

      // 3) Language
      const langOk = languages.includes(questionnaire.preferredLanguage);
      const languageScore = langOk ? 1 : 0;
      if (langOk) {
        reasons.push({
          icon: "globe",
          text: `საუბრობს ${LANGUAGE_LABELS[questionnaire.preferredLanguage] ?? ""}`,
        });
      }

      // 4) Availability vs preferred time
      const pref = questionnaire.preferredTime ?? "any";
      const hasAvailability = (p.availabilities?.length ?? 0) > 0;
      let availabilityScore = hasAvailability ? 0.6 : 0.2;
      if (pref === "any" || !TIME_BANDS[pref]) {
        availabilityScore = hasAvailability ? 1 : 0.2;
      } else if (coversBand(p.availabilities, TIME_BANDS[pref])) {
        availabilityScore = 1;
        const bandLabel =
          pref === "morning" ? "დილის" : pref === "evening" ? "საღამოს" : "შუადღის";
        reasons.push({
          icon: "clock",
          text: `თავისუფალია თქვენთვის სასურველ ${bandLabel} საათებში`,
        });
      }

      // 5) Budget
      let budgetScore = 1;
      if (questionnaire.budget && questionnaire.budget < 1000) {
        budgetScore =
          p.sessionPrice <= questionnaire.budget
            ? 1
            : clamp01(1 - (p.sessionPrice - questionnaire.budget) / questionnaire.budget);
        if (p.sessionPrice <= questionnaire.budget) {
          reasons.push({ icon: "wallet", text: `თქვენს ბიუჯეტში (${p.sessionPrice}₾)` });
        }
      }

      // 6) Gender preference
      const genderOk =
        questionnaire.preferredGender === "ANY" ||
        p.gender === questionnaire.preferredGender;
      const genderScore = genderOk ? 1 : 0;

      const raw =
        specialtyScore * WEIGHTS.specialty +
        goalScore * WEIGHTS.goals +
        languageScore * WEIGHTS.language +
        availabilityScore * WEIGHTS.availability +
        budgetScore * WEIGHTS.budget +
        genderScore * WEIGHTS.gender;

      // Mention a signature approach if we still have room for a reason.
      if (reasons.length < 3 && approaches.length > 0) {
        reasons.push({
          icon: "sparkles",
          text: `მიდგომა: ${APPROACH_LABELS[approaches[0]] ?? approaches[0]}`,
        });
      }

      return {
        ...p,
        compatibility: Math.round(raw * 100),
        matchedSpecialties,
        reasons: reasons.slice(0, 3),
      };
    })
    .sort((a, b) => b.compatibility - a.compatibility || b.rating - a.rating);
}
