"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requirePatient } from "@/lib/session";
import { reflectionSchema } from "@/lib/validations";

/** Private, patient-only reflection captured after a completed session. */
export async function saveReflection(values: unknown) {
  const { patient } = await requirePatient();
  const parsed = reflectionSchema.safeParse(values);
  if (!parsed.success) {
    return { ok: false as const, error: "შენახვა ვერ მოხერხდა" };
  }
  const { bookingId, feelingAfter, mostHelpful, wantsRebook, note } = parsed.data;

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: { reflection: true },
  });
  if (!booking || booking.patientId !== patient.id) {
    return { ok: false as const, error: "ჯავშანი ვერ მოიძებნა" };
  }
  if (booking.reflection) {
    return { ok: false as const, error: "რეფლექსია უკვე შენახულია" };
  }

  await prisma.sessionReflection.create({
    data: {
      bookingId,
      patientId: patient.id,
      feelingAfter,
      mostHelpful: mostHelpful || null,
      wantsRebook: wantsRebook ?? null,
      note: note || null,
    },
  });

  revalidatePath("/patient/appointments");
  return { ok: true as const };
}
