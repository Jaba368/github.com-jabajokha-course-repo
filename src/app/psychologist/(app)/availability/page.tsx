import { requirePsychologist } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { WEEKDAYS } from "@/lib/constants";
import { AvailabilityForm } from "@/components/psychologist/availability-form";

export default async function AvailabilityPage() {
  const { psychologist } = await requirePsychologist();
  const availabilities = await prisma.availability.findMany({
    where: { psychologistId: psychologist.id },
  });

  // Build a full week of day states, prefilling from saved availability.
  const initial = WEEKDAYS.map((w) => {
    const existing = availabilities.find((a) => a.dayOfWeek === w.value);
    return {
      dayOfWeek: w.value,
      enabled: Boolean(existing),
      startTime: existing?.startTime ?? "10:00",
      endTime: existing?.endTime ?? "18:00",
    };
  });

  return (
    <div className="animate-fade-in mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          ხელმისაწვდომობა
        </h1>
        <p className="mt-1 text-muted-foreground">
          აირჩიეთ სამუშაო დღეები და საათები — სლოტები ავტომატურად შეიქმნება
        </p>
      </div>

      <AvailabilityForm initial={initial} />
    </div>
  );
}
