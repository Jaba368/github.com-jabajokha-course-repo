import { prisma } from "@/lib/prisma";
import { BOOKING_STATUS } from "@/lib/constants";
import { formatDateKa, formatWeekdayKa, isSameDay } from "@/lib/datetime";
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
      reflection: { select: { id: true } },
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
    const sessionHappened = !isFuture && b.status !== BOOKING_STATUS.CANCELLED;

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
      canReview: sessionHappened && !b.review,
      hasReview: Boolean(b.review),
      canReflect: sessionHappened && !b.reflection,
      hasReflection: Boolean(b.reflection),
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
      patient: { select: { id: true, user: { select: { name: true } } } },
    },
  });

  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const upcoming: PsychologistBooking[] = [];
  const past: PsychologistBooking[] = [];
  const stats = {
    total: bookings.length,
    pending: 0,
    confirmed: 0,
    completed: 0,
    thisMonth: 0,
    repeatPatients: 0,
  };
  const patientCounts = new Map<string, number>();

  for (const b of bookings) {
    if (b.status === BOOKING_STATUS.PENDING) stats.pending++;
    if (b.status === BOOKING_STATUS.CONFIRMED) stats.confirmed++;
    if (b.status === BOOKING_STATUS.COMPLETED) stats.completed++;
    if (b.date >= monthStart) stats.thisMonth++;
    patientCounts.set(b.patient.id, (patientCounts.get(b.patient.id) ?? 0) + 1);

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
      isToday: isSameDay(b.date, now),
    };

    if (isActive && isFuture) upcoming.push(card);
    else past.push(card);
  }

  stats.repeatPatients = [...patientCounts.values()].filter((c) => c > 1).length;

  past.reverse();
  return { upcoming, past, stats };
}
