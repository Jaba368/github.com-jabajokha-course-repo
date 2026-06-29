"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import {
  questionnaireSchema,
  type QuestionnaireInput,
} from "@/lib/validations";
import { saveQuestionnaire } from "@/lib/actions/questionnaire-actions";
import {
  AGE_GROUPS,
  FREQUENCIES,
  GENDER_PREFERENCES,
  LANGUAGES,
  SPECIALTIES,
} from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const STEPS = [
  "რა გაწუხებთ?",
  "რამდენად ხშირად?",
  "სასურველი სქესი",
  "სასურველი ენა",
  "ასაკობრივი ჯგუფი",
  "გამოცდილება",
];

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
      frequency: "",
      preferredGender: "",
      preferredLanguage: "",
      ageGroup: "",
      attendedBefore: false,
    },
  });

  const fieldsByStep: (keyof QuestionnaireInput)[][] = [
    ["struggles"],
    ["frequency"],
    ["preferredGender"],
    ["preferredLanguage"],
    ["ageGroup"],
    ["attendedBefore"],
  ];

  async function next() {
    const valid = await trigger(fieldsByStep[step]);
    if (!valid) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function back() {
    setStep((s) => Math.max(s - 1, 0));
  }

  async function onSubmit(values: QuestionnaireInput) {
    setPending(true);
    const res = await saveQuestionnaire(values);
    setPending(false);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    toast.success("მადლობა! ვამზადებთ რეკომენდაციებს");
    router.push("/patient/psychologists");
    router.refresh();
  }

  const progress = ((step + 1) / STEPS.length) * 100;
  const isLast = step === STEPS.length - 1;

  return (
    <Card className="mx-auto max-w-2xl">
      <CardContent className="p-6 sm:p-8">
        {/* Progress */}
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between text-sm text-muted-foreground">
            <span>
              ნაბიჯი {step + 1} / {STEPS.length}
            </span>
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
          <h2 className="mb-5 text-xl font-semibold">{STEPS[step]}</h2>

          {/* Step 0: struggles (multi-select) */}
          {step === 0 && (
            <Controller
              control={control}
              name="struggles"
              render={({ field }) => (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {SPECIALTIES.map((s) => {
                    const selected = field.value.includes(s.key);
                    return (
                      <button
                        type="button"
                        key={s.key}
                        onClick={() =>
                          field.onChange(
                            selected
                              ? field.value.filter((v) => v !== s.key)
                              : [...field.value, s.key],
                          )
                        }
                        className={cn(
                          "flex items-center justify-center rounded-xl border px-3 py-3 text-sm font-medium transition-all",
                          selected
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-background hover:border-primary/40",
                        )}
                      >
                        {s.label}
                      </button>
                    );
                  })}
                </div>
              )}
            />
          )}

          {/* Step 1: frequency */}
          {step === 1 && (
            <ChoiceList
              control={control}
              name="frequency"
              options={FREQUENCIES}
            />
          )}

          {/* Step 2: preferred gender */}
          {step === 2 && (
            <ChoiceList
              control={control}
              name="preferredGender"
              options={GENDER_PREFERENCES}
            />
          )}

          {/* Step 3: preferred language */}
          {step === 3 && (
            <ChoiceList control={control} name="preferredLanguage" options={LANGUAGES} />
          )}

          {/* Step 4: age group */}
          {step === 4 && (
            <ChoiceList control={control} name="ageGroup" options={AGE_GROUPS} />
          )}

          {/* Step 5: attended before */}
          {step === 5 && (
            <Controller
              control={control}
              name="attendedBefore"
              render={({ field }) => (
                <RadioGroup
                  value={field.value ? "yes" : "no"}
                  onValueChange={(v) => field.onChange(v === "yes")}
                  className="gap-3"
                >
                  <OptionRow value="yes" label="დიახ, ვყოფილვარ თერაპიაზე" />
                  <OptionRow value="no" label="არა, პირველად ვცდი" />
                </RadioGroup>
              )}
            />
          )}

          {/* show first error of the step */}
          {Object.values(errors).length > 0 && (
            <p className="mt-3 text-xs font-medium text-destructive">
              {fieldsByStep[step]
                .map((f) => errors[f]?.message)
                .filter(Boolean)[0] ?? ""}
            </p>
          )}

          {/* Navigation */}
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

type Option = { key: string; label: string };

function ChoiceList({
  control,
  name,
  options,
}: {
  control: ReturnType<typeof useForm<QuestionnaireInput>>["control"];
  name: "frequency" | "preferredGender" | "preferredLanguage" | "ageGroup";
  options: readonly Option[];
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <RadioGroup
          value={field.value as string}
          onValueChange={field.onChange}
          className="gap-3"
        >
          {options.map((o) => (
            <OptionRow key={o.key} value={o.key} label={o.label} />
          ))}
        </RadioGroup>
      )}
    />
  );
}

function OptionRow({ value, label }: { value: string; label: string }) {
  return (
    <label
      className="flex cursor-pointer items-center gap-3 rounded-xl border bg-background px-4 py-3.5 text-sm transition-colors hover:border-primary/40 has-[:checked]:border-primary has-[:checked]:bg-primary/5"
      htmlFor={`opt-${value}`}
    >
      <RadioGroupItem value={value} id={`opt-${value}`} />
      <span className="font-medium">{label}</span>
    </label>
  );
}
