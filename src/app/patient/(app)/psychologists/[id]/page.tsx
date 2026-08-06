import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  GraduationCap,
  Globe,
  HeartHandshake,
  Lock,
  MessagesSquare,
  PlayCircle,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import { getPsychologistDetail } from "@/lib/data/psychologists";
import {
  APPROACH_LABELS,
  CATEGORY_LABELS,
  GENDER_LABELS,
  LANGUAGE_LABELS,
  SESSION_MODE_LABELS,
  SPECIALTY_LABELS,
  WEEKDAYS,
} from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { RatingStars } from "@/components/rating-stars";
import { Separator } from "@/components/ui/separator";

export default async function PsychologistProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const p = await getPsychologistDetail(id);
  if (!p) notFound();

  const scheduleDays = WEEKDAYS.filter((w) =>
    p.availabilities.some((a) => a.dayOfWeek === w.value),
  );

  return (
    <div className="animate-fade-in space-y-6">
      <Link
        href="/patient/psychologists"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowRight className="h-4 w-4" />
        სიაში დაბრუნება
      </Link>

      {/* Header */}
      <Card>
        <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
          <Avatar className="h-24 w-24 border sm:h-28 sm:w-28">
            {p.photoUrl ? <AvatarImage src={p.photoUrl} alt={p.user.name} /> : null}
            <AvatarFallback className="text-3xl">{p.user.name.charAt(0)}</AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold">{p.user.name}</h1>
              <BadgeCheck className="h-5 w-5 text-primary" />
            </div>
            <p className="text-muted-foreground">
              {CATEGORY_LABELS[p.category] ?? "სპეციალისტი"}
              {p.title ? ` • ${p.title}` : ""}
            </p>
            {p.specialization && (
              <p className="text-sm text-muted-foreground">{p.specialization}</p>
            )}
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
              <RatingStars rating={p.rating} count={p.reviewsCount} size="md" />
              <span className="text-sm text-muted-foreground">
                {p.yearsExperience} წლიანი გამოცდილება
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {(p.category === "FITNESS" || p.category === "NUTRITION"
                ? p.serviceTagsList
                : p.specialtiesList.map((s) => SPECIALTY_LABELS[s] ?? s)
              ).map((label) => (
                <Badge key={label} variant="secondary">
                  {label}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-stretch gap-2 sm:w-44">
            <div className="text-center">
              <span className="text-2xl font-bold">{p.sessionPrice}₾</span>
              <span className="text-sm text-muted-foreground"> / სესია</span>
            </div>
            <Button asChild size="lg">
              <Link href={`/patient/booking/${p.id}`}>დაჯავშნა</Link>
            </Button>
            <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <Video className="h-3.5 w-3.5" />
              {SESSION_MODE_LABELS[p.sessionMode] ?? "ონლაინ"}
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="space-y-6 md:col-span-2">
          {/* Intro video placeholder */}
          <Card className="overflow-hidden">
            <div className="relative flex aspect-video items-center justify-center bg-gradient-to-br from-primary/15 to-secondary">
              <div className="flex flex-col items-center gap-2 text-primary">
                <PlayCircle className="h-14 w-14" />
                <span className="text-sm font-medium">გასაცნობი ვიდეო</span>
                <span className="text-xs text-muted-foreground">დემო · მალე დაემატება</span>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>ჩემ შესახებ</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
                {p.about}
              </p>
            </CardContent>
          </Card>

          {p.myApproach && (
            <ProfileSection icon={Sparkles} title="ჩემი მიდგომა" text={p.myApproach} />
          )}
          {p.whoIWorkWith && (
            <ProfileSection icon={Users} title="ვისთან ვმუშაობ" text={p.whoIWorkWith} />
          )}
          {p.howSessions && (
            <ProfileSection icon={HeartHandshake} title="როგორ ტარდება სესიები" text={p.howSessions} />
          )}

          {/* Reviews */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessagesSquare className="h-5 w-5 text-primary" />
                შეფასებები
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {p.reviews.length === 0 ? (
                <p className="text-sm text-muted-foreground">ჯერ არ არის შეფასებები.</p>
              ) : (
                p.reviews.map((r) => (
                  <div key={r.id} className="rounded-xl border p-4">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="font-medium">{r.patient.user.name}</span>
                      <RatingStars rating={r.rating} />
                    </div>
                    {r.comment && (
                      <p className="text-sm text-muted-foreground">{r.comment}</p>
                    )}
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">დეტალები</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              {p.approachesList.length > 0 && (
                <>
                  <InfoRow icon={Sparkles} label="მიდგომები">
                    {p.approachesList.map((a) => APPROACH_LABELS[a] ?? a).join(", ")}
                  </InfoRow>
                  <Separator />
                </>
              )}
              <InfoRow icon={Globe} label="ენები">
                {p.languagesList.map((l) => LANGUAGE_LABELS[l] ?? l).join(", ")}
              </InfoRow>
              {p.education && (
                <>
                  <Separator />
                  <InfoRow icon={GraduationCap} label="განათლება">
                    {p.education}
                  </InfoRow>
                </>
              )}
              <Separator />
              <InfoRow icon={BadgeCheck} label="სქესი">
                {GENDER_LABELS[p.gender] ?? p.gender}
              </InfoRow>
              {p.nextAvailable && (
                <>
                  <Separator />
                  <InfoRow icon={CalendarClock} label="უახლოესი დრო">
                    {p.nextAvailable.dateLabel}, {p.nextAvailable.time}
                  </InfoRow>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">ხელმისაწვდომი დღეები</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-1.5">
              {scheduleDays.length === 0 ? (
                <p className="text-sm text-muted-foreground">გრაფიკი მალე დაემატება.</p>
              ) : (
                scheduleDays.map((d) => (
                  <Badge key={d.value} variant="accent">
                    {d.label}
                  </Badge>
                ))
              )}
            </CardContent>
          </Card>

          <Link
            href="/privacy"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-accent/50 p-3 text-xs text-muted-foreground transition-colors hover:bg-accent"
          >
            <Lock className="h-3.5 w-3.5" />
            სესია კონფიდენციალური და დაცულია
          </Link>
        </div>
      </div>
    </div>
  );
}

function ProfileSection({
  icon: Icon,
  title,
  text,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  text: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Icon className="h-5 w-5 text-primary" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-line leading-relaxed text-muted-foreground">{text}</p>
      </CardContent>
    </Card>
  );
}

function InfoRow({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-medium text-foreground">{children}</p>
      </div>
    </div>
  );
}
