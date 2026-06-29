import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Lock, Video } from "lucide-react";
import { requirePatient } from "@/lib/session";
import { getBookingData } from "@/lib/data/psychologists";
import { BookingForm } from "@/components/patient/booking-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default async function BookingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requirePatient();
  const { id } = await params;
  const data = await getBookingData(id);
  if (!data) notFound();

  return (
    <div className="animate-fade-in mx-auto max-w-3xl space-y-6">
      <Link
        href={`/patient/psychologists/${id}`}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowRight className="h-4 w-4" />
        პროფილზე დაბრუნება
      </Link>

      <Card>
        <CardContent className="flex items-center gap-4 p-5">
          <Avatar className="h-14 w-14 border">
            {data.photoUrl ? (
              <AvatarImage src={data.photoUrl} alt={data.name} />
            ) : null}
            <AvatarFallback>{data.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h1 className="text-lg font-semibold">{data.name}</h1>
            {data.title && (
              <p className="text-sm text-muted-foreground">{data.title}</p>
            )}
          </div>
          <div className="text-right">
            <p className="text-lg font-bold">{data.sessionPrice}₾</p>
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <Video className="h-3 w-3" /> ონლაინ სესია
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>აირჩიეთ შეხვედრის დრო</CardTitle>
        </CardHeader>
        <CardContent>
          <BookingForm psychologistId={data.id} days={data.days} />
        </CardContent>
      </Card>

      <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        <Lock className="h-3.5 w-3.5" />
        თქვენი ჯავშანი და მონაცემები კონფიდენციალურია
      </p>
    </div>
  );
}
