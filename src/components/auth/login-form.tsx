"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { loginSchema, type LoginInput } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError } from "@/components/auth/field-error";

export function LoginForm({
  role,
  redirectTo,
  demoEmail,
}: {
  role: "PATIENT" | "PSYCHOLOGIST";
  redirectTo: string;
  demoEmail: string;
}) {
  const router = useRouter();
  const [pending, setPending] = React.useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: LoginInput) {
    setPending(true);
    const res = await signIn("credentials", {
      email: values.email,
      password: values.password,
      role,
      redirect: false,
    });
    setPending(false);

    if (res?.error) {
      toast.error("მონაცემები არასწორია ან ანგარიში არ არსებობს");
      return;
    }
    toast.success("წარმატებით შეხვედით");
    router.push(redirectTo);
    router.refresh();
  }

  function fillDemo() {
    setValue("email", demoEmail);
    setValue("password", "demo1234");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
          autoComplete="current-password"
          {...register("password")}
        />
        <FieldError message={errors.password?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={pending}>
        {pending && <Loader2 className="h-4 w-4 animate-spin" />}
        შესვლა
      </Button>

      <Button
        type="button"
        variant="ghost"
        className="w-full text-xs text-muted-foreground"
        onClick={fillDemo}
      >
        დემო მონაცემების შევსება
      </Button>
    </form>
  );
}
