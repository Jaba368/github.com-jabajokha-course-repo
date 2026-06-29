import Link from "next/link";
import { CalendarCog, UserCog } from "lucide-react";
import { requirePsychologist } from "@/lib/session";
import { AccountForm } from "@/components/psychologist/account-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function PsychologistSettingsPage() {
  const { user } = await requirePsychologist();

  return (
    <div className="animate-fade-in mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          პარამეტრები
        </h1>
        <p className="mt-1 text-muted-foreground">მართეთ თქვენი ანგარიში</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>ანგარიში</CardTitle>
          <CardDescription>ძირითადი ანგარიშის მონაცემები</CardDescription>
        </CardHeader>
        <CardContent>
          <AccountForm defaultName={user.name ?? ""} email={user.email ?? ""} />
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="transition-shadow hover:shadow-md">
          <CardContent className="flex items-center gap-3 p-5">
            <UserCog className="h-5 w-5 text-primary" />
            <div className="flex-1">
              <p className="font-medium">პროფესიული პროფილი</p>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href="/psychologist/profile">რედაქტირება</Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="transition-shadow hover:shadow-md">
          <CardContent className="flex items-center gap-3 p-5">
            <CalendarCog className="h-5 w-5 text-primary" />
            <div className="flex-1">
              <p className="font-medium">ხელმისაწვდომობა</p>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href="/psychologist/availability">მართვა</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
