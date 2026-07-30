"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requirePatient } from "@/lib/session";
import { goalSchema, goalProgressSchema } from "@/lib/validations";

export async function createGoal(values: unknown) {
  const { patient } = await requirePatient();
  const parsed = goalSchema.safeParse(values);
  if (!parsed.success) {
    return { ok: false as const, error: "მიზნის შენახვა ვერ მოხერხდა" };
  }
  await prisma.therapyGoal.create({
    data: {
      patientId: patient.id,
      title: parsed.data.title,
      category: parsed.data.category || "custom",
    },
  });
  revalidatePath("/patient/home");
  return { ok: true as const };
}

export async function updateGoalProgress(values: unknown) {
  const { patient } = await requirePatient();
  const parsed = goalProgressSchema.safeParse(values);
  if (!parsed.success) {
    return { ok: false as const, error: "პროგრესის განახლება ვერ მოხერხდა" };
  }
  const { goalId, value } = parsed.data;

  const goal = await prisma.therapyGoal.findUnique({ where: { id: goalId } });
  if (!goal || goal.patientId !== patient.id) {
    return { ok: false as const, error: "მიზანი ვერ მოიძებნა" };
  }

  await prisma.$transaction([
    prisma.therapyGoal.update({
      where: { id: goalId },
      data: { progress: value, status: value >= 100 ? "DONE" : "ACTIVE" },
    }),
    prisma.goalProgress.create({ data: { goalId, value } }),
  ]);

  revalidatePath("/patient/home");
  return { ok: true as const };
}

export async function deleteGoal(goalId: string) {
  const { patient } = await requirePatient();
  const goal = await prisma.therapyGoal.findUnique({ where: { id: goalId } });
  if (!goal || goal.patientId !== patient.id) {
    return { ok: false as const, error: "მიზანი ვერ მოიძებნა" };
  }
  await prisma.therapyGoal.delete({ where: { id: goalId } });
  revalidatePath("/patient/home");
  return { ok: true as const };
}
