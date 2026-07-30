"use client";

import * as React from "react";
import { useForm, Controller, type Control } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, Check, Info, Loader2, ShieldCheck } from "lucide-react";
import {
  questionnaireSchema,
  type QuestionnaireInput,
} from "@/lib/validations";
import { saveQuestionnaire } from "@/lib/actions/questionnaire-actions";
import {
  AGE_GROUPS,
  BUDGET_OPTIONS,
  CONCERNS,
  GENDER_PREFERENCES,
  LANGUAGES,
  PREFERRED_TIMES,
  SESSION_MODES,
  SEVERITIES,
  THERAPY_GOALS,
  WELLBEING_FREQUENCY,
  WELLBEING_QUESTIONS,
} from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const STEP_TITLES = [
  "რა გაწუხებთ?",
  "რამდენად აისახება ეს თქვენს ცხოვრებაზე?",
  "რას ელოდებით თერაპიისგან?",
  "თქვენი პრეფერენციები",
  "მოკლე კითხვები კეთილდღეობაზე",
];

type Ctrl = Control<QuestionnaireInput>;

export function QuestionnaireForm() {
  const router = useRouter();
  const [step, setStep] = React.useState(0);
  const [pending, setPending] = React.useState(false);

  const {
    control,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<QuestionnaireInput>({
    resolver: zodResolver(questionnaireSchema),
    defaultValues: {
      struggles: [],
      severity: "",
      goals: [],
      preferredGender: "",
      preferredLanguage: "",
      sessionMode: "",
      budget: 1000,
      preferredTime: "",
      ageGroup: "",
      attendedBefore: false,
      wellbeing: WELLBEING_QUESTIONS.map((q) => ({ key: q.key, value: 0 })),
    },
  });

  const fieldsByStep: (keyof QuestionnaireInput)[][] = [
    ["struggles"],
    ["severity"],
    ["goals"],
    ["preferredGender", "preferredLanguage", "sessionMode", "preferredTime", "ageGroup"],
    ["wellbeing"],
  ];

  async function next() {
    const valid = await trigger(fieldsByStep[step]);
    if (!valid) return;
    setStep((s) => Math.min(s + 1, STEP_TITLES.length - 1));
  }
  function back() {
    setStep((s) => Math.max(s - 1, 0));
  }

  async function onSubmit(values: QuestionnaireInput) {
    setPending(true);
    const res = await saveQuestionnaire(values);
    setPending(false);
    if (!res.ok) return toast.error(res.error);
    toast.success("მადლობა! ვამზადებთ შესაბამის რეკომენდაციებს");
    router.push("/patient/psychologists");
    router.refresh();
  }

  const progress = ((step + 1) / STEP_TITLES.length) * 100;
  const isLast = step === STEP_TITLES.length - 1;
  const stepError = fieldsByStep[step]
    .map((f) => (errors[f] as { message?: string } | undefined)?.message)
    .filter(Boolean)[0];

  return (
    <Card className="mx-auto max-w-2xl">
      <CardContent className="p-6 sm:p-8">
        {/* Progress */}
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between text-sm text-muted-foreground">
            <span>ნაბიჯი {step + 1} / {STEP_TITLES.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <h2 className="mb-5 text-xl font-semibold">{STEP_TITLES[step]}</h2>

          {step === 0 && (
            <MultiChips control={control} name="struggles" options={CONCERNS} />
          )}

          {step === 1 && (
            <SingleChoice control={control} name="severity" options={SEVERITIES} />
          )}

          {step === 2 && (
            <MultiChips control={control} name="goals" options={THERAPY_GOALS} />
          )}

          {step === 3 && (
            <div className="space-y-5">
              <Field label="სასურველი სქესი">
                <SingleRow control={control} name="preferredGender" options={GENDER_PREFERENCES} />
              </Field>
              <Field label="ენა">
                <SingleRow control={control} name="preferredLanguage" options={LANGUAGES} />
              </Field>
              <Field label="სესიის ფორმატი">
                <SingleRow control={control} name="sessionMode" options={SESSION_MODES} />
              </Field>
              <Field label="სასურველი დრო">
                <SingleRow control={control} name="preferredTime" options={PREFERRED_TIMES} />
              </Field>
              <Field label="ბიუჯეტი (სესიაზე)">
                <BudgetRow control={control} />
              </Field>
              <Field label="ასაკობრივი ჯგუფი">
                <SingleRow control={control} name="ageGroup" options={AGE_GROUPS} />
              </Field>
              <Field label="ყოფილხართ ადრე თერაპიაზე?">
                <AttendedRow control={control} />
              </Field>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <div className="flex items-start gap-2 rounded-xl bg-accent/60 p-3 text-sm text-accent-foreground">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <p className="font-medium">ეს არ წარმოადგენს დიაგნოზს</p>
                  <p className="text-accent-foreground/80">
                    კითხვარი გამოიყენება მხოლოდ იმისთვის, რომ შეგირჩიოთ თქვენთვის
                    უფრო შესაბამისი სპეციალისტები.
                  </p>
                </div>
              </div>
              <Wellbeing control={control} />
            </div>
          )}

          {stepError && (
            <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-destructive">
              <Info className="h-3.5 w-3.5" />
              {stepError}
            </p>
          )}

          <div className="mt-8 flex items-center justify-between gap-3">
            <Button
              type="button"
              variant="ghost"
              onClick={back}
              disabled={step === 0}
              className={cn(step === 0 && "invisible")}
            >
              <ArrowRight className="h-4 w-4" />
              უკან
            </Button>

            {isLast ? (
              <Button type="submit" disabled={pending}>
                {pending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Check className="h-4 w-4" />
                )}
                დასრულება
              </Button>
            ) : (
              <Button type="button" onClick={next}>
                შემდეგი
                <ArrowLeft className="h-4 w-4" />
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

/* ---- field helpers ---- */

type Option = { key: string; label: string };

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}

function MultiChips({
  control,
  name,
  options,
}: {
  control: Ctrl;
  name: "struggles" | "goals";
  options: readonly Option[];
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <div className="flex flex-wrap gap-2">
          {options.map((o) => {
            const selected = field.value.includes(o.key);
            return (
              <button
                type="button"
                key={o.key}
                onClick={() =>
                  field.onChange(
                    selected
                      ? field.value.filter((v: string) => v !== o.key)
                      : [...field.value, o.key],
                  )
                }
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background hover:border-primary/40",
                )}
              >
                {o.label}
              </button>
            );
          })}
        </div>
      )}
    />
  );
}

function SingleChoice({
  control,
  name,
  options,
}: {
  control: Ctrl;
  name: "severity";
  options: readonly Option[];
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <div className="grid gap-2">
          {options.map((o) => (
            <button
              type="button"
              key={o.key}
              onClick={() => field.onChange(o.key)}
              className={cn(
                "rounded-xl border px-4 py-3.5 text-right text-sm font-medium transition-all",
                field.value === o.key
                  ? "border-primary bg-primary/5 text-primary"
                  : "border-border hover:border-primary/40",
              )}
            >
              {o.label}
            </button>
          ))}
        </div>
      )}
    />
  );
}

function SingleRow({
  control,
  name,
  options,
}: {
  control: Ctrl;
  name:
    | "preferredGender"
    | "preferredLanguage"
    | "sessionMode"
    | "preferredTime"
    | "ageGroup";
  options: readonly Option[];
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <div className="flex flex-wrap gap-2">
          {options.map((o) => (
            <button
              type="button"
              key={o.key}
              onClick={() => field.onChange(o.key)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm transition-all",
                field.value === o.key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:border-primary/40",
              )}
            >
              {o.label}
            </button>
          ))}
        </div>
      )}
    />
  );
}

function BudgetRow({ control }: { control: Ctrl }) {
  return (
    <Controller
      control={control}
      name="budget"
      render={({ field }) => (
        <div className="flex flex-wrap gap-2">
          {BUDGET_OPTIONS.map((o) => (
            <button
              type="button"
              key={o.key}
              onClick={() => field.onChange(o.key)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm transition-all",
                field.value === o.key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:border-primary/40",
              )}
            >
              {o.label}
            </button>
          ))}
        </div>
      )}
    />
  );
}

function AttendedRow({ control }: { control: Ctrl }) {
  return (
    <Controller
      control={control}
      name="attendedBefore"
      render={({ field }) => (
        <div className="flex gap-2">
          {[
            { v: true, l: "დიახ" },
            { v: false, l: "არა, პირველად" },
          ].map((o) => (
            <button
              type="button"
              key={o.l}
              onClick={() => field.onChange(o.v)}
              className={cn(
                "flex-1 rounded-xl border py-2.5 text-sm transition-all",
                field.value === o.v
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border hover:border-primary/40",
              )}
            >
              {o.l}
            </button>
          ))}
        </div>
      )}
    />
  );
}

function Wellbeing({ control }: { control: Ctrl }) {
  return (
    <Controller
      control={control}
      name="wellbeing"
      render={({ field }) => (
        <div className="space-y-4">
          {WELLBEING_QUESTIONS.map((q, i) => {
            const current = field.value[i]?.value ?? 0;
            return (
              <div key={q.key} className="rounded-xl border p-3">
                <p className="mb-2 text-sm">{q.label}</p>
                <div className="grid grid-cols-4 gap-1.5">
                  {WELLBEING_FREQUENCY.map((opt) => (
                    <button
                      type="button"
                      key={opt.key}
                      onClick={() => {
                        const nextArr = [...field.value];
                        nextArr[i] = { key: q.key, value: opt.key };
                        field.onChange(nextArr);
                      }}
                      className={cn(
                        "rounded-lg border px-1 py-1.5 text-xs transition-all",
                        current === opt.key
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border hover:border-primary/40",
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    />
  );
}
