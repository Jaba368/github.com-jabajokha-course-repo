"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requirePatient } from "@/lib/session";
import { reviewSchema } from "@/lib/validations";

export async function submitReview(values: unknown) {
  const { patient } = await requirePatient();
  const parsed = reviewSchema.safeParse(values);
  if (!parsed.success) {
    return { ok: false as const, error: "შეფასება ვერ შეინახა" };
  }

  const { bookingId, rating, comment } = parsed.data;
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: { review: true },
  });
  if (!booking || booking.patientId !== patient.id) {
    return { ok: false as const, error: "ჯავშანი ვერ მოიძებნა" };
  }
  if (booking.review) {
    return { ok: false as const, error: "შეფასება უკვე დატოვებულია" };
  }

  await prisma.$transaction(async (tx) => {
    await tx.review.create({
      data: {
        bookingId,
        patientId: patient.id,
        psychologistId: booking.psychologistId,
        rating,
        comment: comment || null,
      },
    });

    // Recompute the psychologist's aggregate rating from real reviews.
    const agg = await tx.review.aggregate({
      where: { psychologistId: booking.psychologistId },
      _avg: { rating: true },
      _count: true,
    });
    await tx.psychologist.update({
      where: { id: booking.psychologistId },
      data: {
        rating: Number((agg._avg.rating ?? 0).toFixed(1)),
        reviewsCount: agg._count,
      },
    });
  });

  revalidatePath("/patient/home");
  revalidatePath("/patient/appointments");
  return { ok: true as const };
}
