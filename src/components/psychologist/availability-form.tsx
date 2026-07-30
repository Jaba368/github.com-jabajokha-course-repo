"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Clock, Copy, Loader2 } from "lucide-react";
import { updateAvailability } from "@/lib/actions/psychologist-actions";
import { WEEKDAYS, SESSION_LENGTHS } from "@/lib/constants";
import { generateSlots, timeToMinutes } from "@/lib/datetime";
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
  breakStart: string;
  breakEnd: string;
};

function slotCount(day: DayState, len: number): number {
  if (!day.enabled) return 0;
  return generateSlots(day.startTime, day.endTime, len).filter((slot) => {
    if (!day.breakStart || !day.breakEnd) return true;
    const s = timeToMinutes(slot);
    const e = s + len;
    return !(s < timeToMinutes(day.breakEnd) && e > timeToMinutes(day.breakStart));
  }).length;
}

export function AvailabilityForm({
  initial,
  initialLength,
}: {
  initial: DayState[];
  initialLength: number;
}) {
  const router = useRouter();
  const [days, setDays] = React.useState<DayState[]>(initial);
  const [sessionLength, setSessionLength] = React.useState(initialLength);
  const [pending, setPending] = React.useState(false);

  function update(dayOfWeek: number, patch: Partial<DayState>) {
    setDays((prev) => prev.map((d) => (d.dayOfWeek === dayOfWeek ? { ...d, ...patch } : d)));
  }

  function copyMonday() {
    const monday = days.find((d) => d.dayOfWeek === 1);
    if (!monday) return;
    setDays((prev) =>
      prev.map((d) =>
        d.dayOfWeek === 1
          ? d
          : {
              ...d,
              enabled: monday.enabled,
              startTime: monday.startTime,
              endTime: monday.endTime,
              breakStart: monday.breakStart,
              breakEnd: monday.breakEnd,
            },
      ),
    );
    toast.success("ორშაბათის გრაფიკი დაკოპირდა ყველა დღეზე");
  }

  async function save() {
    setPending(true);
    const res = await updateAvailability({ sessionLength, days });
    setPending(false);
    if (!res.ok) return toast.error(res.error);
    toast.success("ხელმისაწვდომობა შენახულია");
    router.refresh();
  }

  const totalSlots = days.reduce((sum, d) => sum + slotCount(d, sessionLength), 0);

  return (
    <div className="space-y-4">
      {/* Session length + copy */}
      <div className="flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">სესიის ხანგრძლივობა:</span>
          <div className="flex gap-1.5">
            {SESSION_LENGTHS.map((len) => (
              <button
                key={len}
                type="button"
                onClick={() => setSessionLength(len)}
                className={cn(
                  "rounded-lg border px-3 py-1.5 text-sm transition-all",
                  sessionLength === len
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:border-primary/40",
                )}
              >
                {len} წთ
              </button>
            ))}
          </div>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={copyMonday}>
          <Copy className="h-4 w-4" />
          ორშაბათი ყველა დღეზე
        </Button>
      </div>

      {WEEKDAYS.map((w) => {
        const day = days.find((d) => d.dayOfWeek === w.value)!;
        return (
          <Card key={w.value} className={cn(!day.enabled && "opacity-60")}>
            <CardContent className="space-y-3 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Switch
                    checked={day.enabled}
                    onCheckedChange={(v) => update(w.value, { enabled: v })}
                    aria-label={w.label}
                  />
                  <span className="font-medium">{w.label}</span>
                </div>
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {slotCount(day, sessionLength)} სლოტი
                </span>
              </div>

              {day.enabled && (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <TimeField label="დაწყება" value={day.startTime} onChange={(v) => update(w.value, { startTime: v })} />
                  <TimeField label="დასრულება" value={day.endTime} onChange={(v) => update(w.value, { endTime: v })} />
                  <TimeField label="შესვენება (დან)" value={day.breakStart} onChange={(v) => update(w.value, { breakStart: v })} />
                  <TimeField label="შესვენება (მდე)" value={day.breakEnd} onChange={(v) => update(w.value, { breakEnd: v })} />
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}

      <div className="flex flex-col items-start justify-between gap-3 rounded-2xl bg-accent/50 p-4 sm:flex-row sm:items-center">
        <p className="text-sm text-muted-foreground">
          სულ {totalSlots} სლოტი კვირაში · {sessionLength} წუთიანი სესიები
          ავტომატურად გენერირდება
        </p>
        <Button onClick={save} disabled={pending}>
          {pending && <Loader2 className="h-4 w-4 animate-spin" />}
          შენახვა
        </Button>
      </div>
    </div>
  );
}

function TimeField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex flex-col gap-1 text-xs text-muted-foreground">
      {label}
      <Input type="time" value={value} onChange={(e) => onChange(e.target.value)} className="h-10" />
    </label>
  );
}
