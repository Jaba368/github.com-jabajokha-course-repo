"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { CalendarDays, Check, Clock, Loader2 } from "lucide-react";
import type { BookingDay } from "@/lib/data/psychologists";
import { createBooking } from "@/lib/actions/booking-actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function BookingForm({
  psychologistId,
  days,
}: {
  psychologistId: string;
  days: BookingDay[];
}) {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = React.useState<string | null>(
    days[0]?.dateISO ?? null,
  );
  const [selectedTime, setSelectedTime] = React.useState<string | null>(null);
  const [notes, setNotes] = React.useState("");
  const [pending, setPending] = React.useState(false);

  const activeDay = days.find((d) => d.dateISO === selectedDate) ?? null;

  async function confirm() {
    if (!selectedDate || !selectedTime) {
      toast.error("აირჩიეთ თარიღი და დრო");
      return;
    }
    setPending(true);
    const res = await createBooking({
      psychologistId,
      date: selectedDate,
      startTime: selectedTime,
      notes,
    });
    setPending(false);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    toast.success("ჯავშანი წარმატებით შეიქმნა");
    router.push("/patient/dashboard");
    router.refresh();
  }

  if (days.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed py-14 text-center text-muted-foreground">
        ამ სპეციალისტს ამჟამად არ აქვს თავისუფალი დრო.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Date selection */}
      <div>
        <Label className="mb-3 flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-primary" />
          აირჩიეთ თარიღი
        </Label>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {days.map((d) => {
            const active = d.dateISO === selectedDate;
            return (
              <button
                type="button"
                key={d.dateISO}
                onClick={() => {
                  setSelectedDate(d.dateISO);
                  setSelectedTime(null);
                }}
                className={cn(
                  "flex min-w-[5rem] flex-col items-center rounded-2xl border px-4 py-3 text-sm transition-all",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background hover:border-primary/40",
                )}
              >
                <span className="text-xs opacity-80">{d.weekday}</span>
                <span className="mt-1 font-semibold">
                  {d.dateLabel.split(",")[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Time selection */}
      {activeDay && (
        <div>
          <Label className="mb-3 flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            აირჩიეთ დრო
          </Label>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {activeDay.slots.map((slot) => {
              const active = slot === selectedTime;
              return (
                <button
                  type="button"
                  key={slot}
                  onClick={() => setSelectedTime(slot)}
                  className={cn(
                    "rounded-xl border py-2.5 text-sm font-medium transition-all",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background hover:border-primary/40",
                  )}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Notes */}
      <div className="space-y-1.5">
        <Label htmlFor="notes">შენიშვნა (არასავალდებულო)</Label>
        <Textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="რისი განხილვა გსურთ სესიაზე?"
        />
      </div>

      <Button
        size="lg"
        className="w-full"
        onClick={confirm}
        disabled={pending || !selectedTime}
      >
        {pending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Check className="h-4 w-4" />
        )}
        ჯავშნის დადასტურება
      </Button>
    </div>
  );
}
