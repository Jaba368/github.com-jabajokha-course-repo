"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requirePatient } from "@/lib/session";

const patientProfileSchema = z.object({
  name: z.string().min(2, "სახელი უნდა იყოს მინიმუმ 2 სიმბოლო"),
  phone: z.string().optional().default(""),
  avatarUrl: z.string().optional().default(""),
});

export async function updatePatientProfile(values: unknown) {
  const { user, patient } = await requirePatient();
  const parsed = patientProfileSchema.safeParse(values);
  if (!parsed.success) {
    return { ok: false as const, error: "შეავსეთ ველები სწორად" };
  }
  const { name, phone, avatarUrl } = parsed.data;

  await prisma.$transaction([
    prisma.user.update({ where: { id: user.id }, data: { name } }),
    prisma.patient.update({
      where: { id: patient.id },
      data: { phone: phone || null, avatarUrl: avatarUrl || null },
    }),
  ]);

  revalidatePath("/patient/settings");
  revalidatePath("/patient/home");
  revalidatePath("/patient/appointments");
  return { ok: true as const };
}
