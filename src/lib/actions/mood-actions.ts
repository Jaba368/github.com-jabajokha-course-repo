"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requirePatient } from "@/lib/session";
import { moodSchema } from "@/lib/validations";
import { startOfDay } from "@/lib/datetime";
import { MOOD_BY_VALUE } from "@/lib/constants";

/** Records today's mood (one entry per day — upserted). */
export async function saveMood(values: unknown) {
  const { patient } = await requirePatient();
  const parsed = moodSchema.safeParse(values);
  if (!parsed.success) {
    return { ok: false as const, error: "განწყობის შენახვა ვერ მოხერხდა" };
  }
  const { mood, note } = parsed.data;
  const label = parsed.data.label || MOOD_BY_VALUE[mood]?.label || "";
  const today = startOfDay(new Date());

  await prisma.moodEntry.upsert({
    where: { patientId_date: { patientId: patient.id, date: today } },
    update: { mood, label, note: note || null },
    create: { patientId: patient.id, date: today, mood, label, note: note || null },
  });

  revalidatePath("/patient/home");
  return { ok: true as const };
}
