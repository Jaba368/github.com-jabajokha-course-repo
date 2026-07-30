"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requirePatient } from "@/lib/session";
import { bookingSchema } from "@/lib/validations";
import { BOOKING_STATUS, SESSION_DURATION_MINUTES } from "@/lib/constants";
import { addMinutesToTime, startOfDay } from "@/lib/datetime";

function generateRoomName(): string {
  return `psyconnect-${Math.random().toString(36).slice(2, 10)}${Date.now()
    .toString(36)
    .slice(-4)}`;
}

export async function createBooking(values: unknown) {
  const { patient } = await requirePatient();
  const parsed = bookingSchema.safeParse(values);
  if (!parsed.success) {
    return { ok: false as const, error: "შეავსეთ ჯავშნის მონაცემები" };
  }

  const { psychologistId, date, startTime, notes } = parsed.data;
  const appointmentDate = startOfDay(new Date(date));

  const psych = await prisma.psychologist.findUnique({
    where: { id: psychologistId },
    select: { sessionLength: true },
  });
  const endTime = addMinutesToTime(
    startTime,
    psych?.sessionLength ?? SESSION_DURATION_MINUTES,
  );

  // Prevent double-booking of the same psychologist slot.
  const clash = await prisma.booking.findFirst({
    where: {
      psychologistId,
      date: appointmentDate,
      startTime,
      status: { in: [BOOKING_STATUS.PENDING, BOOKING_STATUS.CONFIRMED] },
    },
  });
  if (clash) {
    return { ok: false as const, error: "ეს დრო უკვე დაკავებულია" };
  }

  const roomName = generateRoomName();

  const booking = await prisma.booking.create({
    data: {
      patientId: patient.id,
      psychologistId,
      date: appointmentDate,
      startTime,
      endTime,
      notes: notes || null,
      status: BOOKING_STATUS.PENDING,
      roomName,
      videoSession: {
        create: { roomName, provider: process.env.NEXT_PUBLIC_VIDEO_PROVIDER ?? "jitsi" },
      },
    },
  });

  revalidatePath("/patient/home");
  revalidatePath("/patient/appointments");
  revalidatePath("/psychologist/dashboard");
  return { ok: true as const, bookingId: booking.id };
}

async function updateBookingStatus(
  bookingId: string,
  status: string,
  guard: "patient" | "psychologist",
) {
  if (guard === "patient") {
    const { patient } = await requirePatient();
    const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
    if (!booking || booking.patientId !== patient.id) {
      return { ok: false as const, error: "ჯავშანი ვერ მოიძებნა" };
    }
  }
  await prisma.booking.update({ where: { id: bookingId }, data: { status } });
  revalidatePath("/patient/home");
  revalidatePath("/patient/appointments");
  revalidatePath("/psychologist/dashboard");
  return { ok: true as const };
}

export async function cancelBooking(bookingId: string) {
  return updateBookingStatus(bookingId, BOOKING_STATUS.CANCELLED, "patient");
}
