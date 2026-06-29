import { parseStringArray } from "./serializers";
import type { Psychologist, Questionnaire } from "@prisma/client";

/**
 * Simple, transparent matching engine for the demo (no AI).
 * Scores each psychologist against the patient's latest questionnaire:
 *   +3 per overlapping specialty/struggle
 *   +2 if preferred language is offered
 *   +2 if gender preference matches (0 if "ANY")
 *   + rating as a small tie-breaker
 *
 * Replace with a smarter service later — callers only depend on the
 * returned ordering and the `matchScore` field. Generic over the row type so
 * included relations (user, availabilities) survive in the result type.
 */
export type Scored<T> = T & {
  matchScore: number;
  matchedSpecialties: string[];
};

export function scorePsychologists<T extends Psychologist>(
  psychologists: T[],
  questionnaire: Questionnaire | null,
): Scored<T>[] {
  if (!questionnaire) {
    return psychologists
      .map((p) => ({ ...p, matchScore: p.rating, matchedSpecialties: [] }))
      .sort((a, b) => b.matchScore - a.matchScore);
  }

  const struggles = parseStringArray(questionnaire.struggles);

  return psychologists
    .map((p) => {
      const specialties = parseStringArray(p.specialties);
      const languages = parseStringArray(p.languages);
      const matchedSpecialties = specialties.filter((s) =>
        struggles.includes(s),
      );

      let score = matchedSpecialties.length * 3;
      if (languages.includes(questionnaire.preferredLanguage)) score += 2;
      if (
        questionnaire.preferredGender !== "ANY" &&
        p.gender === questionnaire.preferredGender
      ) {
        score += 2;
      }
      score += p.rating; // tie-breaker

      return { ...p, matchScore: score, matchedSpecialties };
    })
    .sort((a, b) => b.matchScore - a.matchScore);
}
