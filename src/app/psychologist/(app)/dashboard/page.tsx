import Link from "next/link";
import {
  BellRing,
  CalendarClock,
  CalendarCog,
  MessageSquare,
  Repeat,
  Star,
  Sun,
  TrendingUp,
  UserCog,
} from "lucide-react";
import { requirePsychologist } from "@/lib/session";
import { getPsychologistBookings } from "@/lib/data/bookings";
import { BOOKING_STATUS } from "@/lib/constants";
import { PsychologistBookingCard } from "@/components/psychologist/psychologist-booking-card";
import { EmptyState } from "@/components/empty-state";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default async function PsychologistDashboardPage() {
  const { user, psychologist } = await requirePsychologist();
  const { upcoming, past, stats } = await getPsychologistBookings(psychologist.id);

  const firstName = (user.name ?? "").split(" ")[0] || "ექიმო";
  const today = upcoming.filter((b) => b.isToday);
  const requests = upcoming.filter((b) => b.status === BOOKING_STATUS.PENDING);

  const analytics = [
    { icon: TrendingUp, label: "სესიები ამ თვეში", value: stats.thisMonth },
    {
      icon: Star,
      label: "საშუალო შეფასება",
      value: `${psychologist.rating.toFixed(1)} (${psychologist.reviewsCount})`,
    },
    { icon: Repeat, label: "განმეორებითი პაციენტები", value: stats.repeatPatients },
    { icon: CalendarClock, label: "მომავალი შეხვედრები", value: upcoming.length },
  ];

  return (
    <div className="animate-fade-in space-y-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            გამარჯობა, {firstName} 👋
          </h1>
          <p className="mt-1 text-muted-foreground">აი თქვენი პრაქტიკის მიმოხილვა</p>
        </div>
        {!psychologist.isProfileComplete && (
          <Badge variant="warning" className="px-3 py-1.5">
            შეავსეთ პროფილი ხილვადობისთვის
          </Badge>
        )}
      </div>

      {/* Analytics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {analytics.map((s) => (
          <Card key={s.label}>
            <CardContent className="flex items-center gap-3 p-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <s.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xl font-bold leading-none">{s.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Today */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Sun className="h-5 w-5 text-amber-500" />
          <h2 className="text-xl font-semibold">დღეს</h2>
        </div>
        {today.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              დღეს დაგეგმილი შეხვედრები არ გაქვთ
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {today.map((b) => (
              <PsychologistBookingCard key={b.id} booking={b} />
            ))}
          </div>
        )}
      </section>

      {/* Patient requests */}
      {requests.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <BellRing className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-semibold">პაციენტების მოთხოვნები</h2>
            <Badge variant="warning">{requests.length}</Badge>
          </div>
          <div className="space-y-3">
            {requests.map((b) => (
              <PsychologistBookingCard key={b.id} booking={b} />
            ))}
          </div>
        </section>
      )}

      {/* Quick actions */}
      <div className="grid gap-4 sm:grid-cols-3">
        <ActionCard href="/psychologist/availability" icon={CalendarCog} title="ხელმისაწვდომობა" text="მართეთ სამუშაო საათები" />
        <ActionCard href="/psychologist/profile" icon={UserCog} title="პროფილის რედაქტირება" text="განაახლეთ ინფორმაცია" />
        <Card className="border-dashed">
          <CardContent className="flex h-full flex-col items-start justify-center gap-1 p-5">
            <span className="flex items-center gap-2 font-medium text-muted-foreground">
              <MessageSquare className="h-5 w-5" />
              შეტყობინებები
            </span>
            <p className="text-sm text-muted-foreground">მალე დაემატება</p>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <CalendarClock className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">მომავალი შეხვედრები</h2>
        </div>
        {upcoming.length === 0 ? (
          <EmptyState icon={CalendarClock} title="ამჟამად მომავალი შეხვედრები არ გაქვთ" />
        ) : (
          <div className="space-y-3">
            {upcoming.map((b) => (
              <PsychologistBookingCard key={b.id} booking={b} />
            ))}
          </div>
        )}
      </section>

      {/* History */}
      {past.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">ისტორია</h2>
          <div className="space-y-3">
            {past.slice(0, 5).map((b) => (
              <PsychologistBookingCard key={b.id} booking={b} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function ActionCard({
  href,
  icon: Icon,
  title,
  text,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  text: string;
}) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <Link href={href}>
        <CardHeader>
          <span className="mb-1 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Icon className="h-5 w-5" />
          </span>
          <CardTitle className="text-base">{title}</CardTitle>
          <p className="text-sm text-muted-foreground">{text}</p>
        </CardHeader>
      </Link>
    </Card>
  );
}
