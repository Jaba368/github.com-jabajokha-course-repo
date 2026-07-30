import { generateSlots, isSameDay, timeToMinutes } from "./datetime";
import { SESSION_DURATION_MINUTES } from "./constants";

type AvailabilityLike = {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  breakStart?: string | null;
  breakEnd?: string | null;
};

/** Calendar dates within `horizonDays` (from today) that have a schedule. */
export function availableDatesWithin(
  availabilities: AvailabilityLike[],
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

function inBreak(
  slot: string,
  duration: number,
  breakStart?: string | null,
  breakEnd?: string | null,
): boolean {
  if (!breakStart || !breakEnd) return false;
  const s = timeToMinutes(slot);
  const e = s + duration;
  const bs = timeToMinutes(breakStart);
  const be = timeToMinutes(breakEnd);
  return s < be && e > bs; // overlaps the break window
}

/** Slot start times available on a date, excluding past, booked and breaks. */
export function availableSlotsForDate(
  availabilities: AvailabilityLike[],
  date: Date,
  bookedStartTimes: string[] = [],
  now = new Date(),
  duration = SESSION_DURATION_MINUTES,
): string[] {
  const avail = availabilities.find((a) => a.dayOfWeek === date.getDay());
  if (!avail) return [];

  const booked = new Set(bookedStartTimes);
  const isToday = isSameDay(date, now);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  return generateSlots(avail.startTime, avail.endTime, duration).filter((slot) => {
    if (booked.has(slot)) return false;
    if (inBreak(slot, duration, avail.breakStart, avail.breakEnd)) return false;
    if (isToday && timeToMinutes(slot) <= nowMinutes + 30) return false;
    return true;
  });
}

/** The soonest schedule-based slot (ignores existing bookings — used on cards). */
export function nextAvailableFromSchedule(
  availabilities: AvailabilityLike[],
  from = new Date(),
  horizonDays = 21,
  duration = SESSION_DURATION_MINUTES,
): { date: Date; time: string } | null {
  for (const date of availableDatesWithin(availabilities, horizonDays, from)) {
    const slots = availableSlotsForDate(availabilities, date, [], from, duration);
    if (slots.length > 0) return { date, time: slots[0] };
  }
  return null;
}
