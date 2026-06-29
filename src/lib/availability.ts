import type { Availability } from "@prisma/client";
import { generateSlots, isSameDay, timeToMinutes } from "./datetime";

/** Calendar dates within `horizonDays` (from today) that have a schedule. */
export function availableDatesWithin(
  availabilities: Pick<Availability, "dayOfWeek" | "startTime" | "endTime">[],
  horizonDays = 21,
  from = new Date(),
): Date[] {
  const days = new Set(availabilities.map((a) => a.dayOfWeek));
  const base = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const result: Date[] = [];
  for (let i = 0; i < horizonDays; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    if (days.has(d.getDay())) result.push(d);
  }
  return result;
}

/** Slot start times available on a given date, excluding past + booked. */
export function availableSlotsForDate(
  availabilities: Pick<Availability, "dayOfWeek" | "startTime" | "endTime">[],
  date: Date,
  bookedStartTimes: string[] = [],
  now = new Date(),
): string[] {
  const avail = availabilities.find((a) => a.dayOfWeek === date.getDay());
  if (!avail) return [];

  const booked = new Set(bookedStartTimes);
  const isToday = isSameDay(date, now);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  return generateSlots(avail.startTime, avail.endTime).filter((slot) => {
    if (booked.has(slot)) return false;
    // Keep only future slots when the date is today (small buffer of 30m).
    if (isToday && timeToMinutes(slot) <= nowMinutes + 30) return false;
    return true;
  });
}

/** The soonest schedule-based slot (ignores existing bookings — used on cards). */
export function nextAvailableFromSchedule(
  availabilities: Pick<Availability, "dayOfWeek" | "startTime" | "endTime">[],
  from = new Date(),
  horizonDays = 21,
): { date: Date; time: string } | null {
  for (const date of availableDatesWithin(availabilities, horizonDays, from)) {
    const slots = availableSlotsForDate(availabilities, date, [], from);
    if (slots.length > 0) return { date, time: slots[0] };
  }
  return null;
}
