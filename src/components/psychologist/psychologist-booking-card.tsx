"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { CalendarDays, Check, Clock, Loader2, Video, X } from "lucide-react";
import { setBookingStatus } from "@/lib/actions/psychologist-actions";
import { BOOKING_STATUS } from "@/lib/constants";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { BookingStatusBadge } from "@/components/booking-status-badge";

export type PsychologistBooking = {
  id: string;
  patientName: string;
  dateLabel: string;
  weekday: string;
  startTime: string;
  endTime: string;
  status: string;
  notes: string | null;
  canJoin: boolean;
  isUpcoming: boolean;
  isToday: boolean;
};

export function PsychologistBookingCard({
  booking,
}: {
  booking: PsychologistBooking;
}) {
  const router = useRouter();
  const [pending, setPending] = React.useState<string | null>(null);

  async function update(status: string, label: string) {
    setPending(status);
    const res = await setBookingStatus(booking.id, status);
    setPending(null);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    toast.success(label);
    router.refresh();
  }

  return (
    <Card>
      <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
        <Avatar className="h-12 w-12 border">
          <AvatarFallback>{booking.patientName.charAt(0)}</AvatarFallback>
        </Avatar>

        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold">{booking.patientName}</h3>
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
          {booking.notes && (
            <p className="mt-2 rounded-lg bg-muted px-3 py-2 text-sm text-muted-foreground">
              {booking.notes}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {booking.status === BOOKING_STATUS.PENDING && (
            <>
              <Button
                size="sm"
                onClick={() =>
                  update(BOOKING_STATUS.CONFIRMED, "ჯავშანი დადასტურდა")
                }
                disabled={pending !== null}
              >
                {pending === BOOKING_STATUS.CONFIRMED ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Check className="h-4 w-4" />
                )}
                დადასტურება
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="text-destructive hover:text-destructive"
                onClick={() =>
                  update(BOOKING_STATUS.CANCELLED, "ჯავშანი უარყოფილია")
                }
                disabled={pending !== null}
              >
                <X className="h-4 w-4" />
                უარყოფა
              </Button>
            </>
          )}

          {booking.status === BOOKING_STATUS.CONFIRMED && (
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                update(BOOKING_STATUS.COMPLETED, "მონიშნულია დასრულებულად")
              }
              disabled={pending !== null}
            >
              დასრულება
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
