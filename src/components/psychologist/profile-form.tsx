"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import {
  psychologistProfileSchema,
  type PsychologistProfileInput,
} from "@/lib/validations";
import { updatePsychologistProfile } from "@/lib/actions/psychologist-actions";
import { GENDERS, LANGUAGES, SPECIALTIES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { FieldError } from "@/components/auth/field-error";
import { cn } from "@/lib/utils";

export type ProfileFormValues = PsychologistProfileInput;

export function ProfileForm({
  defaultValues,
  name,
}: {
  defaultValues: ProfileFormValues;
  name: string;
}) {
  const router = useRouter();
  const [pending, setPending] = React.useState(false);
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(psychologistProfileSchema),
    defaultValues,
  });

  const photoUrl = watch("photoUrl");

  async function onSubmit(values: ProfileFormValues) {
    setPending(true);
    const res = await updatePsychologistProfile(values);
    setPending(false);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    toast.success("პროფილი შენახულია");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Photo */}
      <div className="flex items-center gap-4">
        <Avatar className="h-20 w-20 border">
          {photoUrl ? <AvatarImage src={photoUrl} alt={name} /> : null}
          <AvatarFallback className="text-2xl">
            {name.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-1.5">
          <Label htmlFor="photoUrl">პროფილის ფოტო (ბმული)</Label>
          <Input
            id="photoUrl"
            placeholder="https://..."
            {...register("photoUrl")}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="title">პოზიცია</Label>
          <Input
            id="title"
            placeholder="მაგ. კლინიკური ფსიქოლოგი"
            {...register("title")}
          />
        </div>
        <div className="space-y-1.5">
          <Label>სქესი</Label>
          <Controller
            control={control}
            name="gender"
            render={({ field }) => (
              <div className="flex gap-2">
                {GENDERS.map((g) => (
                  <button
                    type="button"
                    key={g.key}
                    onClick={() => field.onChange(g.key)}
                    className={cn(
                      "flex-1 rounded-xl border py-2.5 text-sm font-medium transition-all",
                      field.value === g.key
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border hover:border-primary/40",
                    )}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            )}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="shortIntro">მოკლე აღწერა (ჩანს ბარათზე)</Label>
        <Input
          id="shortIntro"
          placeholder="ერთი წინადადება თქვენ შესახებ"
          {...register("shortIntro")}
        />
        <FieldError message={errors.shortIntro?.message} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="about">ჩემ შესახებ</Label>
        <Textarea
          id="about"
          rows={5}
          placeholder="მოგვიყევით თქვენი მიდგომისა და გამოცდილების შესახებ"
          {...register("about")}
        />
        <FieldError message={errors.about?.message} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="education">განათლება</Label>
        <Input
          id="education"
          placeholder="უნივერსიტეტი, ხარისხი"
          {...register("education")}
        />
      </div>

      {/* Specialties */}
      <div className="space-y-2">
        <Label>სპეციალიზაცია</Label>
        <Controller
          control={control}
          name="specialties"
          render={({ field }) => (
            <div className="flex flex-wrap gap-2">
              {SPECIALTIES.map((s) => {
                const active = field.value?.includes(s.key);
                return (
                  <button
                    type="button"
                    key={s.key}
                    onClick={() =>
                      field.onChange(
                        active
                          ? field.value.filter((v) => v !== s.key)
                          : [...(field.value ?? []), s.key],
                      )
                    }
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 text-sm transition-all",
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border hover:border-primary/40",
                    )}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
          )}
        />
        <FieldError message={errors.specialties?.message} />
      </div>

      {/* Languages */}
      <div className="space-y-2">
        <Label>ენები</Label>
        <Controller
          control={control}
          name="languages"
          render={({ field }) => (
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map((l) => {
                const active = field.value?.includes(l.key);
                return (
                  <button
                    type="button"
                    key={l.key}
                    onClick={() =>
                      field.onChange(
                        active
                          ? field.value.filter((v) => v !== l.key)
                          : [...(field.value ?? []), l.key],
                      )
                    }
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 text-sm transition-all",
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border hover:border-primary/40",
                    )}
                  >
                    {l.label}
                  </button>
                );
              })}
            </div>
          )}
        />
        <FieldError message={errors.languages?.message} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="yearsExperience">გამოცდილება (წელი)</Label>
          <Input
            id="yearsExperience"
            type="number"
            min={0}
            {...register("yearsExperience")}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="sessionPrice">სესიის ფასი (₾)</Label>
          <Input
            id="sessionPrice"
            type="number"
            min={0}
            {...register("sessionPrice")}
          />
        </div>
      </div>

      <Button type="submit" size="lg" disabled={pending}>
        {pending && <Loader2 className="h-4 w-4 animate-spin" />}
        პროფილის შენახვა
      </Button>
    </form>
  );
}
