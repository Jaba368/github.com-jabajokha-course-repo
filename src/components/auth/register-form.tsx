"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { registerSchema, type RegisterInput } from "@/lib/validations";
import {
  registerPatient,
  registerPsychologist,
} from "@/lib/actions/auth-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError } from "@/components/auth/field-error";

export function RegisterForm({
  role,
  redirectTo,
}: {
  role: "PATIENT" | "PSYCHOLOGIST";
  redirectTo: string;
}) {
  const router = useRouter();
  const [pending, setPending] = React.useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  async function onSubmit(values: RegisterInput) {
    setPending(true);
    const action = role === "PATIENT" ? registerPatient : registerPsychologist;
    const res = await action(values);

    if (!res.ok) {
      setPending(false);
      toast.error(res.error);
      return;
    }

    // Auto-login right after a successful registration.
    const login = await signIn("credentials", {
      email: values.email,
      password: values.password,
      role,
      redirect: false,
    });
    setPending(false);

    if (login?.error) {
      toast.success("ანგარიში შეიქმნა — გთხოვთ შეხვიდეთ");
      router.push(role === "PATIENT" ? "/patient/login" : "/psychologist/login");
      return;
    }
    toast.success("ანგარიში წარმატებით შეიქმნა");
    router.push(redirectTo);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="name">სახელი და გვარი</Label>
        <Input id="name" placeholder="სახელი გვარი" {...register("name")} />
        <FieldError message={errors.name?.message} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="email">ელ. ფოსტა</Label>
        <Input
          id="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          {...register("email")}
        />
        <FieldError message={errors.email?.message} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="password">პაროლი</Label>
        <Input
          id="password"
          type="password"
          placeholder="••••••••"
          autoComplete="new-password"
          {...register("password")}
        />
        <FieldError message={errors.password?.message} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="confirmPassword">გაიმეორეთ პაროლი</Label>
        <Input
          id="confirmPassword"
          type="password"
          placeholder="••••••••"
          autoComplete="new-password"
          {...register("confirmPassword")}
        />
        <FieldError message={errors.confirmPassword?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={pending}>
        {pending && <Loader2 className="h-4 w-4 animate-spin" />}
        რეგისტრაცია
      </Button>
    </form>
  );
}
