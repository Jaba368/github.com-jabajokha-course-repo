import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowRight, Lock, ShieldCheck } from "lucide-react";
import { requireUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { ROLES } from "@/lib/constants";
import { VideoRoom } from "@/components/video/video-room";
import { Badge } from "@/components/ui/badge";

const JITSI_DOMAIN = process.env.NEXT_PUBLIC_JITSI_DOMAIN || "meet.jit.si";

export default async function SessionPage({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  const user = await requireUser();
  const { bookingId } = await params;

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: {
      videoSession: true,
      patient: { include: { user: { select: { id: true, name: true } } } },
      psychologist: {
        include: { user: { select: { id: true, name: true } } },
      },
    },
  });

  if (!booking) notFound();

  const isPatient = booking.patient.user.id === user.id;
  const isPsychologist = booking.psychologist.user.id === user.id;
  // Only the two participants may enter the room.
  if (!isPatient && !isPsychologist) {
    redirect(user.role === ROLES.PSYCHOLOGIST ? "/psychologist/dashboard" : "/patient/dashboard");
  }

  const otherName = isPatient
    ? booking.psychologist.user.name
    : booking.patient.user.name;
  const redirectTo = isPatient
    ? "/patient/dashboard"
    : "/psychologist/dashboard";
  const roomName = booking.videoSession?.roomName ?? booking.roomName;

  return (
    <div className="flex h-screen flex-col bg-background">
      <header className="flex items-center justify-between gap-4 border-b px-4 py-3">
        <div className="min-w-0">
          <h1 className="truncate font-semibold">
            სესია: {otherName}
          </h1>
          <p className="text-xs text-muted-foreground">
            {booking.startTime}–{booking.endTime}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="success" className="hidden gap-1 sm:flex">
            <ShieldCheck className="h-3.5 w-3.5" />
            დაცული კავშირი
          </Badge>
          <Badge variant="accent" className="hidden gap-1 sm:flex">
            <Lock className="h-3.5 w-3.5" />
            კონფიდენციალური
          </Badge>
          <Link
            href={redirectTo}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            გასვლა
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <div className="flex-1 overflow-hidden p-3">
        <VideoRoom
          roomName={roomName}
          displayName={user.name ?? "მონაწილე"}
          domain={JITSI_DOMAIN}
          redirectTo={redirectTo}
        />
      </div>
    </div>
  );
}
