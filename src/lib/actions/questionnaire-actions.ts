"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requirePatient } from "@/lib/session";
import { questionnaireSchema } from "@/lib/validations";
import { serializeStringArray } from "@/lib/serializers";

export async function saveQuestionnaire(values: unknown) {
  const { patient } = await requirePatient();
  const parsed = questionnaireSchema.safeParse(values);
  if (!parsed.success) {
    return { ok: false as const, error: "შეავსეთ ყველა ველი" };
  }

  const d = parsed.data;

  await prisma.questionnaire.create({
    data: {
      patientId: patient.id,
      struggles: serializeStringArray(d.struggles),
      severity: d.severity,
      goals: serializeStringArray(d.goals),
      preferredGender: d.preferredGender,
      preferredLanguage: d.preferredLanguage,
      sessionMode: d.sessionMode,
      budget: d.budget,
      preferredTime: d.preferredTime,
      ageGroup: d.ageGroup,
      attendedBefore: d.attendedBefore,
      wellbeing: JSON.stringify(d.wellbeing),
      // Normalized copy of every answer for auditing / extensibility.
      answers: {
        create: [
          { questionKey: "struggles", value: JSON.stringify(d.struggles) },
          { questionKey: "severity", value: JSON.stringify(d.severity) },
          { questionKey: "goals", value: JSON.stringify(d.goals) },
          { questionKey: "preferredGender", value: JSON.stringify(d.preferredGender) },
          { questionKey: "preferredLanguage", value: JSON.stringify(d.preferredLanguage) },
          { questionKey: "sessionMode", value: JSON.stringify(d.sessionMode) },
          { questionKey: "budget", value: JSON.stringify(d.budget) },
          { questionKey: "preferredTime", value: JSON.stringify(d.preferredTime) },
          { questionKey: "ageGroup", value: JSON.stringify(d.ageGroup) },
          { questionKey: "attendedBefore", value: JSON.stringify(d.attendedBefore) },
          { questionKey: "wellbeing", value: JSON.stringify(d.wellbeing) },
        ],
      },
    },
  });

  revalidatePath("/patient/psychologists");
  revalidatePath("/patient/home");
  return { ok: true as const };
}
