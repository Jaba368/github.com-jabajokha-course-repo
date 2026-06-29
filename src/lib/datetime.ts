import { MONTHS_KA, SESSION_DURATION_MINUTES, WEEKDAY_LABELS } from "./constants";

/** "09:00" -> minutes since midnight */
export function timeToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

/** minutes since midnight -> "09:00" */
export function minutesToTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/**
 * Generate appointment slot start times for a day given a working window.
 * Slots are SESSION_DURATION_MINUTES apart.
 */
export function generateSlots(
  startTime: string,
  endTime: string,
  duration = SESSION_DURATION_MINUTES,
): string[] {
  const slots: string[] = [];
  const start = timeToMinutes(startTime);
  const end = timeToMinutes(endTime);
  for (let t = start; t + duration <= end; t += duration) {
    slots.push(minutesToTime(t));
  }
  return slots;
}

export function addMinutesToTime(time: string, minutes: number): string {
  return minutesToTime(timeToMinutes(time) + minutes);
}

/** Localized Georgian date, e.g. "29 ივნისი, 2026". */
export function formatDateKa(date: Date): string {
  return `${date.getDate()} ${MONTHS_KA[date.getMonth()]}, ${date.getFullYear()}`;
}

/** Localized weekday name. */
export function formatWeekdayKa(date: Date): string {
  return WEEKDAY_LABELS[date.getDay()] ?? "";
}

/** Short form "29 ივნ" used in compact cards. */
export function formatShortDateKa(date: Date): string {
  return `${date.getDate()} ${MONTHS_KA[date.getMonth()].slice(0, 3)}`;
}

/** Returns the next `count` calendar dates starting today (inclusive). */
export function upcomingDates(count: number, from = new Date()): Date[] {
  const dates: Date[] = [];
  const base = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  for (let i = 0; i < count; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    dates.push(d);
  }
  return dates;
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
