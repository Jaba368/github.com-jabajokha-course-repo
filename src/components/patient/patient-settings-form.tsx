"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { updatePatientProfile } from "@/lib/actions/patient-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type FormValues = { name: string; phone: string; avatarUrl: string };

export function PatientSettingsForm({
  defaultValues,
  email,
}: {
  defaultValues: FormValues;
  email: string;
}) {
  const router = useRouter();
  const [pending, setPending] = React.useState(false);
  const { register, handleSubmit, watch } = useForm<FormValues>({
    defaultValues,
  });

  const avatarUrl = watch("avatarUrl");
  const name = watch("name");

  async function onSubmit(values: FormValues) {
    setPending(true);
    const res = await updatePatientProfile(values);
    setPending(false);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    toast.success("პროფილი განახლდა");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="flex items-center gap-4">
        <Avatar className="h-16 w-16 border">
          {avatarUrl ? <AvatarImage src={avatarUrl} alt={name} /> : null}
          <AvatarFallback className="text-lg">
            {name?.charAt(0) || "?"}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-1.5">
          <Label htmlFor="avatarUrl">ფოტოს ბმული</Label>
          <Input
            id="avatarUrl"
            placeholder="https://..."
            {...register("avatarUrl")}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="name">სახელი და გვარი</Label>
        <Input id="name" {...register("name")} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="email">ელ. ფოსტა</Label>
        <Input id="email" value={email} disabled />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="phone">ტელეფონი</Label>
        <Input id="phone" placeholder="+995 5xx xx xx xx" {...register("phone")} />
      </div>

      <Button type="submit" disabled={pending}>
        {pending && <Loader2 className="h-4 w-4 animate-spin" />}
        შენახვა
      </Button>
    </form>
  );
}
