"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Lock } from "lucide-react";
import { saveReflection } from "@/lib/actions/reflection-actions";
import { MOOD_OPTIONS } from "@/lib/constants";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function ReflectionDialog({ bookingId }: { bookingId: string }) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [feeling, setFeeling] = React.useState(4);
  const [mostHelpful, setMostHelpful] = React.useState("");
  const [wantsRebook, setWantsRebook] = React.useState<boolean | null>(null);
  const [pending, setPending] = React.useState(false);

  async function submit() {
    setPending(true);
    const res = await saveReflection({
      bookingId,
      feelingAfter: feeling,
      mostHelpful,
      wantsRebook: wantsRebook ?? false,
      note: "",
    });
    setPending(false);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    toast.success("რეფლექსია შენახულია");
    setOpen(false);
    router.refresh();
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="secondary" size="sm">
          რეფლექსია
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>სესიის შემდეგ</DialogTitle>
          <DialogDescription className="flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5" />
            ეს ჩანაწერი მხოლოდ თქვენ ხედავთ
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label className="mb-2 block">როგორ გრძნობ თავს ახლა?</Label>
            <div className="flex justify-between gap-2">
              {MOOD_OPTIONS.map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setFeeling(m.value)}
                  className={cn(
                    "flex flex-1 flex-col items-center gap-1 rounded-xl border py-2 text-xs transition-all",
                    feeling === m.value
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/40",
                  )}
                >
                  <span className="text-xl">{m.emoji}</span>
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="helpful">რა იყო ყველაზე სასარგებლო?</Label>
            <Textarea
              id="helpful"
              value={mostHelpful}
              onChange={(e) => setMostHelpful(e.target.value)}
              placeholder="მოკლედ ჩაინიშნე შენთვის..."
            />
          </div>

          <div>
            <Label className="mb-2 block">
              გსურს შემდეგი შეხვედრის დაჯავშნა?
            </Label>
            <div className="flex gap-2">
              {[
                { v: true, l: "დიახ" },
                { v: false, l: "ჯერ არა" },
              ].map((o) => (
                <button
                  key={o.l}
                  type="button"
                  onClick={() => setWantsRebook(o.v)}
                  className={cn(
                    "flex-1 rounded-xl border py-2 text-sm transition-all",
                    wantsRebook === o.v
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:border-primary/40",
                  )}
                >
                  {o.l}
                </button>
              ))}
            </div>
          </div>

          <Button onClick={submit} disabled={pending} className="w-full">
            {pending && <Loader2 className="h-4 w-4 animate-spin" />}
            შენახვა
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
