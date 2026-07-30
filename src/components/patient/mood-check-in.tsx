"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Check, Loader2 } from "lucide-react";
import { saveMood } from "@/lib/actions/mood-actions";
import { MOOD_OPTIONS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export function MoodCheckIn({ todayMood }: { todayMood: number | null }) {
  const router = useRouter();
  const [selected, setSelected] = React.useState<number | null>(todayMood);
  const [savedValue, setSavedValue] = React.useState<number | null>(todayMood);
  const [note, setNote] = React.useState("");
  const [pending, startTransition] = React.useTransition();

  function save() {
    if (selected === null) {
      toast.error("აირჩიე ერთ-ერთი ვარიანტი");
      return;
    }
    const value = selected;
    // Optimistic: reflect the saved state immediately.
    setSavedValue(value);
    startTransition(async () => {
      const res = await saveMood({ mood: value, note });
      if (!res.ok) {
        setSavedValue(todayMood);
        toast.error(res.error);
        return;
      }
      toast.success("განწყობა შენახულია 💚");
      setNote("");
      router.refresh();
    });
  }

  return (
    <div className="rounded-3xl border bg-card p-6 shadow-sm sm:p-8">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        როგორ გრძნობ თავს დღეს?
      </h1>
      <p className="mt-1.5 text-muted-foreground">
        აირჩიე ის, რაც ყველაზე ახლოსაა შენს მდგომარეობასთან
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {MOOD_OPTIONS.map((m) => {
          const active = selected === m.value;
          return (
            <button
              key={m.key}
              type="button"
              onClick={() => setSelected(m.value)}
              className={cn(
                "group flex flex-col items-center gap-1 rounded-2xl border p-4 text-center transition-all",
                active
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-border hover:border-primary/40 hover:bg-muted/50",
              )}
            >
              <span className="text-4xl transition-transform group-hover:scale-110">
                {m.emoji}
              </span>
              <span className="mt-1 font-semibold">{m.label}</span>
              <span className="text-xs text-muted-foreground">{m.subtitle}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4">
        <Textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="სურვილის შემთხვევაში დაამატე შენიშვნა (არასავალდებულო)"
          className="min-h-[64px]"
        />
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {savedValue !== null
            ? "დღევანდელი განწყობა შენახულია — ვნახოთ პროგრესი დროთა განმავლობაში"
            : "შეინახე და ვნახოთ პროგრესი დროთა განმავლობაში"}
        </p>
        <Button onClick={save} disabled={pending}>
          {pending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Check className="h-4 w-4" />
          )}
          შენახვა
        </Button>
      </div>
    </div>
  );
}
