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
    return { ok: false as const, error: "შეავსეთ ყველა კითხვა" };
  }

  const data = parsed.data;

  await prisma.questionnaire.create({
    data: {
      patientId: patient.id,
      struggles: serializeStringArray(data.struggles),
      frequency: data.frequency,
      preferredGender: data.preferredGender,
      preferredLanguage: data.preferredLanguage,
      ageGroup: data.ageGroup,
      attendedBefore: data.attendedBefore,
      // Keep a normalized copy of every answer for auditing / extensibility.
      answers: {
        create: [
          { questionKey: "struggles", value: JSON.stringify(data.struggles) },
          { questionKey: "frequency", value: JSON.stringify(data.frequency) },
          {
            questionKey: "preferredGender",
            value: JSON.stringify(data.preferredGender),
          },
          {
            questionKey: "preferredLanguage",
            value: JSON.stringify(data.preferredLanguage),
          },
          { questionKey: "ageGroup", value: JSON.stringify(data.ageGroup) },
          {
            questionKey: "attendedBefore",
            value: JSON.stringify(data.attendedBefore),
          },
        ],
      },
    },
  });

  revalidatePath("/patient/psychologists");
  revalidatePath("/patient/dashboard");
  return { ok: true as const };
}
