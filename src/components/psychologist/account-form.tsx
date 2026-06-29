"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { updatePsychologistAccount } from "@/lib/actions/psychologist-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function AccountForm({
  defaultName,
  email,
}: {
  defaultName: string;
  email: string;
}) {
  const router = useRouter();
  const [pending, setPending] = React.useState(false);
  const { register, handleSubmit } = useForm<{ name: string }>({
    defaultValues: { name: defaultName },
  });

  async function onSubmit(values: { name: string }) {
    setPending(true);
    const res = await updatePsychologistAccount(values);
    setPending(false);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    toast.success("ანგარიში განახლდა");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-1.5">
        <Label htmlFor="name">სახელი და გვარი</Label>
        <Input id="name" {...register("name")} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="email">ელ. ფოსტა</Label>
        <Input id="email" value={email} disabled />
      </div>
      <Button type="submit" disabled={pending}>
        {pending && <Loader2 className="h-4 w-4 animate-spin" />}
        შენახვა
      </Button>
    </form>
  );
}
