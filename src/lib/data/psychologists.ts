import { prisma } from "@/lib/prisma";
import { parseStringArray } from "@/lib/serializers";
import { scorePsychologists } from "@/lib/matching";
import {
  availableDatesWithin,
  availableSlotsForDate,
  nextAvailableFromSchedule,
} from "@/lib/availability";
import { formatDateKa, formatWeekdayKa, startOfDay } from "@/lib/datetime";
import { BOOKING_STATUS } from "@/lib/constants";
import type { NextAvailable, PsychologistCardData } from "@/lib/types";

function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function computeNextAvailable(
  availabilities: {
    dayOfWeek: number;
    startTime: string;
    endTime: string;
    breakStart?: string | null;
    breakEnd?: string | null;
  }[],
  duration: number,
): NextAvailable | null {
  const next = nextAvailableFromSchedule(availabilities, new Date(), 21, duration);
  if (!next) return null;
  return {
    dateISO: toISODate(next.date),
    dateLabel: formatDateKa(next.date),
    weekday: formatWeekdayKa(next.date),
    time: next.time,
  };
}

/**
 * All complete psychologist profiles as card data, ranked by compatibility
 * with the patient's most recent questionnaire (if any).
 */
export async function getRecommendedPsychologists(
  patientId: string,
): Promise<{ cards: PsychologistCardData[]; hasQuestionnaire: boolean }> {
  const [psychologists, questionnaire] = await Promise.all([
    prisma.psychologist.findMany({
      where: { isProfileComplete: true },
      include: {
        user: { select: { name: true } },
        availabilities: true,
      },
    }),
    prisma.questionnaire.findFirst({
      where: { patientId },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const scored = scorePsychologists(psychologists, questionnaire);

  const cards: PsychologistCardData[] = scored.map((p) => ({
    id: p.id,
    name: p.user.name,
    photoUrl: p.photoUrl,
    title: p.title,
    category: p.category,
    specialization: p.specialization,
    serviceTags: parseStringArray(p.serviceTags),
    shortIntro: p.shortIntro,
    specialties: parseStringArray(p.specialties),
    languages: parseStringArray(p.languages),
    approaches: parseStringArray(p.approaches),
    yearsExperience: p.yearsExperience,
    sessionPrice: p.sessionPrice,
    sessionMode: p.sessionMode,
    rating: p.rating,
    reviewsCount: p.reviewsCount,
    gender: p.gender,
    compatibility: p.compatibility,
    matchedSpecialties: p.matchedSpecialties,
    reasons: p.reasons,
    nextAvailable: computeNextAvailable(p.availabilities, p.sessionLength),
  }));

  return { cards, hasQuestionnaire: Boolean(questionnaire) };
}

export async function getPsychologistDetail(id: string) {
  const p = await prisma.psychologist.findUnique({
    where: { id },
    include: {
      user: { select: { name: true } },
      availabilities: { orderBy: { dayOfWeek: "asc" } },
      reviews: {
        orderBy: { createdAt: "desc" },
        take: 5,
        include: { patient: { include: { user: { select: { name: true } } } } },
      },
    },
  });
  if (!p) return null;

  return {
    ...p,
    specialtiesList: parseStringArray(p.specialties),
    languagesList: parseStringArray(p.languages),
    approachesList: parseStringArray(p.approaches),
    serviceTagsList: parseStringArray(p.serviceTags),
    nextAvailable: computeNextAvailable(p.availabilities, p.sessionLength),
  };
}

export type BookingDay = {
  dateISO: string;
  dateLabel: string;
  weekday: string;
  slots: string[];
};

/** Psychologist summary + open slots for the next three weeks. */
export async function getBookingData(id: string) {
  const p = await prisma.psychologist.findUnique({
    where: { id },
    include: {
      user: { select: { name: true } },
      availabilities: true,
    },
  });
  if (!p) return null;

  const horizon = availableDatesWithin(p.availabilities, 21);

  const bookings = await prisma.booking.findMany({
    where: {
      psychologistId: id,
      date: { gte: startOfDay(new Date()) },
      status: { in: [BOOKING_STATUS.PENDING, BOOKING_STATUS.CONFIRMED] },
    },
    select: { date: true, startTime: true },
  });

  const days: BookingDay[] = horizon
    .map((date) => {
      const taken = bookings
        .filter((b) => startOfDay(b.date).getTime() === date.getTime())
        .map((b) => b.startTime);
      const slots = availableSlotsForDate(
        p.availabilities,
        date,
        taken,
        new Date(),
        p.sessionLength,
      );
      return {
        dateISO: toISODate(date),
        dateLabel: formatDateKa(date),
        weekday: formatWeekdayKa(date),
        slots,
      };
    })
    .filter((d) => d.slots.length > 0);

  return {
    id: p.id,
    name: p.user.name,
    title: p.title,
    photoUrl: p.photoUrl,
    sessionPrice: p.sessionPrice,
    sessionMode: p.sessionMode,
    days,
  };
}
