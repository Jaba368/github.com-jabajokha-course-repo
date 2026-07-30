"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Minus, Plus, Target, Trophy, X } from "lucide-react";
import {
  createGoal,
  deleteGoal,
  updateGoalProgress,
} from "@/lib/actions/goal-actions";
import { GOAL_PRESETS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type GoalItem = {
  id: string;
  title: string;
  progress: number;
  status: string;
};

export function GoalsPanel({ goals }: { goals: GoalItem[] }) {
  const router = useRouter();
  const [custom, setCustom] = React.useState("");
  const [pending, setPending] = React.useState<string | null>(null);
  // Optimistic progress overlay
  const [overrides, setOverrides] = React.useState<Record<string, number>>({});

  async function add(title: string, category: string) {
    if (!title.trim()) return;
    setPending("add");
    const res = await createGoal({ title, category });
    setPending(null);
    if (!res.ok) return toast.error(res.error);
    toast.success("მიზანი დაემატა");
    setCustom("");
    router.refresh();
  }

  async function adjust(goal: GoalItem, delta: number) {
    const value = Math.max(0, Math.min(100, (overrides[goal.id] ?? goal.progress) + delta));
    setOverrides((o) => ({ ...o, [goal.id]: value }));
    setPending(goal.id);
    const res = await updateGoalProgress({ goalId: goal.id, value });
    setPending(null);
    if (!res.ok) {
      setOverrides((o) => ({ ...o, [goal.id]: goal.progress }));
      return toast.error(res.error);
    }
    if (value >= 100) toast.success("გილოცავ! მიზანი მიღწეულია 🎉");
    router.refresh();
  }

  async function remove(id: string) {
    setPending(id);
    const res = await deleteGoal(id);
    setPending(null);
    if (!res.ok) return toast.error(res.error);
    router.refresh();
  }

  const usedTitles = new Set(goals.map((g) => g.title));

  return (
    <div className="space-y-4">
      {/* Presets */}
      <div className="flex flex-wrap gap-2">
        {GOAL_PRESETS.filter((p) => !usedTitles.has(p.label)).map((p) => (
          <button
            key={p.key}
            type="button"
            disabled={pending === "add"}
            onClick={() => add(p.label, p.key)}
          >
            <Badge
              variant="outline"
              className="cursor-pointer gap-1 py-1.5 hover:border-primary hover:text-primary"
            >
              <Plus className="h-3 w-3" />
              {p.label}
            </Badge>
          </button>
        ))}
      </div>

      {/* Custom goal */}
      <div className="flex gap-2">
        <Input
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
          placeholder="საკუთარი მიზანი..."
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add(custom, "custom");
            }
          }}
        />
        <Button
          variant="outline"
          onClick={() => add(custom, "custom")}
          disabled={pending === "add" || !custom.trim()}
        >
          {pending === "add" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            "დამატება"
          )}
        </Button>
      </div>

      {/* Goal list */}
      {goals.length === 0 ? (
        <div className="rounded-2xl border border-dashed py-10 text-center text-sm text-muted-foreground">
          <Target className="mx-auto mb-2 h-6 w-6 opacity-60" />
          ჯერ არ გაქვს დამატებული მიზნები
        </div>
      ) : (
        <div className="space-y-3">
          {goals.map((g) => {
            const progress = overrides[g.id] ?? g.progress;
            const done = progress >= 100;
            return (
              <div key={g.id} className="rounded-2xl border p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-medium">
                    {done && <Trophy className="h-4 w-4 text-amber-500" />}
                    {g.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => remove(g.id)}
                    className="text-muted-foreground hover:text-destructive"
                    aria-label="წაშლა"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all",
                        done ? "bg-emerald-500" : "bg-primary",
                      )}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="w-10 text-right text-sm tabular-nums text-muted-foreground">
                    {progress}%
                  </span>
                  <div className="flex gap-1">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => adjust(g, -10)}
                      disabled={pending === g.id || progress <= 0}
                      aria-label="შემცირება"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => adjust(g, 10)}
                      disabled={pending === g.id || progress >= 100}
                      aria-label="გაზრდა"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
