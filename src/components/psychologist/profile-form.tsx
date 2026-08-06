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
import {
  APPROACHES,
  GENDERS,
  LANGUAGES,
  SERVICE_TAG_SUGGESTIONS,
  SESSION_MODES,
  SPECIALIST_CATEGORIES,
  SPECIALTIES,
} from "@/lib/constants";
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
  const category = watch("category");
  const tagSuggestions = SERVICE_TAG_SUGGESTIONS[category] ?? [];

  async function onSubmit(values: ProfileFormValues) {
    setPending(true);
    const res = await updatePsychologistProfile(values);
    setPending(false);
    if (!res.ok) return toast.error(res.error);
    toast.success("პროფილი შენახულია");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Photo */}
      <div className="flex items-center gap-4">
        <Avatar className="h-20 w-20 border">
          {photoUrl ? <AvatarImage src={photoUrl} alt={name} /> : null}
          <AvatarFallback className="text-2xl">{name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-1.5">
          <Label htmlFor="photoUrl">პროფილის ფოტო (ბმული)</Label>
          <Input id="photoUrl" placeholder="https://..." {...register("photoUrl")} />
        </div>
      </div>

      {/* Category */}
      <div className="space-y-1.5">
        <Label>კატეგორია</Label>
        <Controller
          control={control}
          name="category"
          render={({ field }) => (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {SPECIALIST_CATEGORIES.map((c) => (
                <button
                  type="button"
                  key={c.key}
                  onClick={() => field.onChange(c.key)}
                  className={cn(
                    "rounded-xl border py-2.5 text-sm font-medium transition-all",
                    field.value === c.key
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:border-primary/40",
                  )}
                >
                  {c.label}
                </button>
              ))}
            </div>
          )}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="specialization">სპეციალიზაცია (ერთი ხაზი)</Label>
        <Input
          id="specialization"
          placeholder="მაგ. ძალისმიერი ვარჯიში და წონის კლება"
          {...register("specialization")}
        />
      </div>

      {tagSuggestions.length > 0 && (
        <ChipMultiField
          control={control}
          name="serviceTags"
          label="სერვისები"
          options={tagSuggestions.map((t) => ({ key: t, label: t }))}
        />
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="title">პოზიცია</Label>
          <Input id="title" placeholder="მაგ. კლინიკური ფსიქოლოგი" {...register("title")} />
        </div>
        <div className="space-y-1.5">
          <Label>სქესი</Label>
          <Controller
            control={control}
            name="gender"
            render={({ field }) => (
              <ChoiceButtons value={field.value} onChange={field.onChange} options={GENDERS} />
            )}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label>სესიის ფორმატი</Label>
        <Controller
          control={control}
          name="sessionMode"
          render={({ field }) => (
            <ChoiceButtons value={field.value} onChange={field.onChange} options={SESSION_MODES} />
          )}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="shortIntro">მოკლე აღწერა (ჩანს ბარათზე)</Label>
        <Input id="shortIntro" placeholder="ერთი წინადადება თქვენ შესახებ" {...register("shortIntro")} />
        <FieldError message={errors.shortIntro?.message} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="about">ჩემ შესახებ</Label>
        <Textarea id="about" rows={4} placeholder="მოგვიყევით თქვენი გამოცდილების შესახებ" {...register("about")} />
        <FieldError message={errors.about?.message} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="myApproach">ჩემი მიდგომა</Label>
        <Textarea id="myApproach" rows={3} placeholder="როგორ მუშაობთ პაციენტებთან" {...register("myApproach")} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="whoIWorkWith">ვისთან ვმუშაობ</Label>
          <Textarea id="whoIWorkWith" rows={3} placeholder="ვისთვისაა თქვენი სესიები" {...register("whoIWorkWith")} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="howSessions">როგორ ტარდება სესიები</Label>
          <Textarea id="howSessions" rows={3} placeholder="სესიის ფორმატი და მიმდინარეობა" {...register("howSessions")} />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="education">განათლება</Label>
        <Input id="education" placeholder="უნივერსიტეტი, ხარისხი" {...register("education")} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="introVideoUrl">გასაცნობი ვიდეოს ბმული (არასავალდებულო)</Label>
        <Input id="introVideoUrl" placeholder="https://..." {...register("introVideoUrl")} />
      </div>

      {/* Specialties */}
      <ChipMultiField
        control={control}
        name="specialties"
        label="სპეციალიზაცია"
        options={SPECIALTIES}
        error={errors.specialties?.message}
      />

      {/* Approaches */}
      <ChipMultiField
        control={control}
        name="approaches"
        label="თერაპიის მიდგომები"
        options={APPROACHES.map((a) => ({ key: a.key, label: a.label.split(" (")[0] }))}
      />

      {/* Languages */}
      <ChipMultiField
        control={control}
        name="languages"
        label="ენები"
        options={LANGUAGES}
        error={errors.languages?.message}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="yearsExperience">გამოცდილება (წელი)</Label>
          <Input id="yearsExperience" type="number" min={0} {...register("yearsExperience")} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="sessionPrice">სესიის ფასი (₾)</Label>
          <Input id="sessionPrice" type="number" min={0} {...register("sessionPrice")} />
        </div>
      </div>

      <Button type="submit" size="lg" disabled={pending}>
        {pending && <Loader2 className="h-4 w-4 animate-spin" />}
        პროფილის შენახვა
      </Button>
    </form>
  );
}

function ChoiceButtons({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: readonly { key: string; label: string }[];
}) {
  return (
    <div className="flex gap-2">
      {options.map((o) => (
        <button
          type="button"
          key={o.key}
          onClick={() => onChange(o.key)}
          className={cn(
            "flex-1 rounded-xl border py-2.5 text-sm font-medium transition-all",
            value === o.key
              ? "border-primary bg-primary/10 text-primary"
              : "border-border hover:border-primary/40",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function ChipMultiField({
  control,
  name,
  label,
  options,
  error,
}: {
  control: ReturnType<typeof useForm<ProfileFormValues>>["control"];
  name: "specialties" | "languages" | "approaches" | "serviceTags";
  label: string;
  options: readonly { key: string; label: string }[];
  error?: string;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <div className="flex flex-wrap gap-2">
            {options.map((o) => {
              const active = field.value?.includes(o.key);
              return (
                <button
                  type="button"
                  key={o.key}
                  onClick={() =>
                    field.onChange(
                      active
                        ? field.value.filter((v: string) => v !== o.key)
                        : [...(field.value ?? []), o.key],
                    )
                  }
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-sm transition-all",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border hover:border-primary/40",
                  )}
                >
                  {o.label}
                </button>
              );
            })}
          </div>
        )}
      />
      <FieldError message={error} />
    </div>
  );
}
