"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Clock, Loader2 } from "lucide-react";
import { updateAvailability } from "@/lib/actions/psychologist-actions";
import { WEEKDAYS, SESSION_DURATION_MINUTES } from "@/lib/constants";
import { generateSlots } from "@/lib/datetime";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type DayState = {
  dayOfWeek: number;
  enabled: boolean;
  startTime: string;
  endTime: string;
};

export function AvailabilityForm({ initial }: { initial: DayState[] }) {
  const router = useRouter();
  const [days, setDays] = React.useState<DayState[]>(initial);
  const [pending, setPending] = React.useState(false);

  function update(dayOfWeek: number, patch: Partial<DayState>) {
    setDays((prev) =>
      prev.map((d) => (d.dayOfWeek === dayOfWeek ? { ...d, ...patch } : d)),
    );
  }

  async function save() {
    setPending(true);
    const res = await updateAvailability({ days });
    setPending(false);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    toast.success("ხელმისაწვდომობა შენახულია");
    router.refresh();
  }

  const totalSlots = days.reduce((sum, d) => {
    if (!d.enabled) return sum;
    return sum + generateSlots(d.startTime, d.endTime).length;
  }, 0);

  return (
    <div className="space-y-4">
      {WEEKDAYS.map((w) => {
        const day = days.find((d) => d.dayOfWeek === w.value)!;
        const slotCount = day.enabled
          ? generateSlots(day.startTime, day.endTime).length
          : 0;
        return (
          <Card
            key={w.value}
            className={cn(!day.enabled && "opacity-60")}
          >
            <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
              <div className="flex w-40 items-center gap-3">
                <Switch
                  checked={day.enabled}
                  onCheckedChange={(v) => update(w.value, { enabled: v })}
                  aria-label={w.label}
                />
                <span className="font-medium">{w.label}</span>
              </div>

              <div className="flex flex-1 items-center gap-2">
                <Input
                  type="time"
                  value={day.startTime}
                  disabled={!day.enabled}
                  onChange={(e) =>
                    update(w.value, { startTime: e.target.value })
                  }
                  className="w-32"
                />
                <span className="text-muted-foreground">–</span>
                <Input
                  type="time"
                  value={day.endTime}
                  disabled={!day.enabled}
                  onChange={(e) => update(w.value, { endTime: e.target.value })}
                  className="w-32"
                />
              </div>

              <span className="flex items-center gap-1.5 text-sm text-muted-foreground sm:w-32 sm:justify-end">
                <Clock className="h-4 w-4" />
                {slotCount} სლოტი
              </span>
            </CardContent>
          </Card>
        );
      })}

      <div className="flex flex-col items-start justify-between gap-3 rounded-2xl bg-accent/50 p-4 sm:flex-row sm:items-center">
        <p className="text-sm text-muted-foreground">
          სულ {totalSlots} შეხვედრის სლოტი კვირაში · ({SESSION_DURATION_MINUTES}{" "}
          წუთიანი სესიები ავტომატურად გენერირდება)
        </p>
        <Button onClick={save} disabled={pending}>
          {pending && <Loader2 className="h-4 w-4 animate-spin" />}
          შენახვა
        </Button>
      </div>
    </div>
  );
}
