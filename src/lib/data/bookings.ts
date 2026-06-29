import { prisma } from "@/lib/prisma";
import { BOOKING_STATUS } from "@/lib/constants";
import { formatDateKa, formatWeekdayKa } from "@/lib/datetime";
import type { PatientBooking } from "@/components/patient/patient-booking-card";
import type { PsychologistBooking } from "@/components/psychologist/psychologist-booking-card";

function bookingDateTime(date: Date, startTime: string): Date {
  const d = new Date(date);
  const [h, m] = startTime.split(":").map(Number);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m);
}

export async function getPatientBookings(patientId: string) {
  const bookings = await prisma.booking.findMany({
    where: { patientId },
    orderBy: { date: "asc" },
    include: {
      review: { select: { id: true } },
      psychologist: {
        select: { photoUrl: true, title: true, user: { select: { name: true } } },
      },
    },
  });

  const now = new Date();
  const upcoming: PatientBooking[] = [];
  const past: PatientBooking[] = [];

  for (const b of bookings) {
    const start = bookingDateTime(b.date, b.startTime);
    const isFuture = start.getTime() >= now.getTime() - 60 * 60 * 1000;
    const isActive =
      b.status === BOOKING_STATUS.PENDING ||
      b.status === BOOKING_STATUS.CONFIRMED;

    const card: PatientBooking = {
      id: b.id,
      psychologistName: b.psychologist.user.name,
      psychologistPhoto: b.psychologist.photoUrl,
      title: b.psychologist.title,
      dateLabel: formatDateKa(b.date),
      weekday: formatWeekdayKa(b.date),
      startTime: b.startTime,
      endTime: b.endTime,
      status: b.status,
      canJoin: isActive && isFuture,
      canCancel: isActive && isFuture,
      canReview:
        !isFuture && b.status !== BOOKING_STATUS.CANCELLED && !b.review,
      hasReview: Boolean(b.review),
    };

    if (isActive && isFuture) upcoming.push(card);
    else past.push(card);
  }

  past.reverse(); // most recent first
  return { upcoming, past };
}

export async function getPsychologistBookings(psychologistId: string) {
  const bookings = await prisma.booking.findMany({
    where: { psychologistId },
    orderBy: { date: "asc" },
    include: {
      patient: { select: { user: { select: { name: true } } } },
    },
  });

  const now = new Date();
  const upcoming: PsychologistBooking[] = [];
  const past: PsychologistBooking[] = [];
  const stats = { total: bookings.length, pending: 0, confirmed: 0, completed: 0 };

  for (const b of bookings) {
    if (b.status === BOOKING_STATUS.PENDING) stats.pending++;
    if (b.status === BOOKING_STATUS.CONFIRMED) stats.confirmed++;
    if (b.status === BOOKING_STATUS.COMPLETED) stats.completed++;

    const start = bookingDateTime(b.date, b.startTime);
    const isFuture = start.getTime() >= now.getTime() - 60 * 60 * 1000;
    const isActive =
      b.status === BOOKING_STATUS.PENDING ||
      b.status === BOOKING_STATUS.CONFIRMED;

    const card: PsychologistBooking = {
      id: b.id,
      patientName: b.patient.user.name,
      dateLabel: formatDateKa(b.date),
      weekday: formatWeekdayKa(b.date),
      startTime: b.startTime,
      endTime: b.endTime,
      status: b.status,
      notes: b.notes,
      canJoin: isActive && isFuture,
      isUpcoming: isActive && isFuture,
    };

    if (isActive && isFuture) upcoming.push(card);
    else past.push(card);
  }

  past.reverse();
  return { upcoming, past, stats };
}
