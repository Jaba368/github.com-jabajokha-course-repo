import { prisma } from "@/lib/prisma";
import { startOfDay } from "@/lib/datetime";
import { MONTHS_KA } from "@/lib/constants";

export type MoodPoint = { dateISO: string; label: string; value: number | null };

export async function getMoodData(patientId: string, days = 30) {
  const from = startOfDay(new Date());
  from.setDate(from.getDate() - (days - 1));

  const entries = await prisma.moodEntry.findMany({
    where: { patientId, date: { gte: from } },
    orderBy: { date: "asc" },
  });

  const byDay = new Map<number, number>();
  for (const e of entries) byDay.set(startOfDay(e.date).getTime(), e.mood);

  const series: MoodPoint[] = [];
  const base = startOfDay(new Date());
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(base);
    d.setDate(base.getDate() - i);
    const key = d.getTime();
    series.push({
      dateISO: `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`,
      label: `${d.getDate()} ${MONTHS_KA[d.getMonth()].slice(0, 3)}`,
      value: byDay.has(key) ? byDay.get(key)! : null,
    });
  }

  const recorded = series.filter((s) => s.value !== null);
  const avg =
    recorded.length > 0
      ? recorded.reduce((a, b) => a + (b.value ?? 0), 0) / recorded.length
      : null;

  // Current streak of consecutive days with an entry, counting back from today.
  let streak = 0;
  for (let i = series.length - 1; i >= 0; i--) {
    if (series[i].value !== null) streak++;
    else break;
  }

  const todayEntry = byDay.get(base.getTime()) ?? null;

  return { series, avg, streak, count: recorded.length, todayMood: todayEntry };
}

export async function getGoals(patientId: string) {
  return prisma.therapyGoal.findMany({
    where: { patientId, status: { not: "ARCHIVED" } },
    orderBy: { createdAt: "desc" },
  });
}
