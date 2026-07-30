"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { CalendarDays, Clock, Loader2, Video } from "lucide-react";
import { cancelBooking } from "@/lib/actions/booking-actions";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BookingStatusBadge } from "@/components/booking-status-badge";
import { ReviewDialog } from "@/components/patient/review-dialog";
import { ReflectionDialog } from "@/components/patient/reflection-dialog";

export type PatientBooking = {
  id: string;
  psychologistName: string;
  psychologistPhoto: string | null;
  title: string | null;
  dateLabel: string;
  weekday: string;
  startTime: string;
  endTime: string;
  status: string;
  canJoin: boolean;
  canCancel: boolean;
  canReview: boolean;
  hasReview: boolean;
  canReflect: boolean;
  hasReflection: boolean;
};

export function PatientBookingCard({ booking }: { booking: PatientBooking }) {
  const router = useRouter();
  const [pending, setPending] = React.useState(false);

  async function onCancel() {
    setPending(true);
    const res = await cancelBooking(booking.id);
    setPending(false);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    toast.success("ჯავშანი გაუქმდა");
    router.refresh();
  }

  return (
    <Card>
      <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
        <Avatar className="h-12 w-12 border">
          {booking.psychologistPhoto ? (
            <AvatarImage
              src={booking.psychologistPhoto}
              alt={booking.psychologistName}
            />
          ) : null}
          <AvatarFallback>
            {booking.psychologistName.charAt(0)}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold">{booking.psychologistName}</h3>
            <BookingStatusBadge status={booking.status} />
          </div>
          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              {booking.weekday}, {booking.dateLabel}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {booking.startTime}–{booking.endTime}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {booking.canReflect && <ReflectionDialog bookingId={booking.id} />}
          {booking.canReview && !booking.hasReview && (
            <ReviewDialog
              bookingId={booking.id}
              psychologistName={booking.psychologistName}
            />
          )}
          {booking.canCancel && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onCancel}
              disabled={pending}
              className="text-destructive hover:text-destructive"
            >
              {pending && <Loader2 className="h-4 w-4 animate-spin" />}
              გაუქმება
            </Button>
          )}
          {booking.canJoin && (
            <Button asChild size="sm">
              <Link href={`/session/${booking.id}`}>
                <Video className="h-4 w-4" />
                შესვლა
              </Link>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
