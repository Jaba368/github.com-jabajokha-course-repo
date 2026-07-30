import Link from "next/link";
import {
  ArrowLeft,
  CalendarHeart,
  ClipboardList,
  Flame,
  LineChart,
  Sparkles,
  Target,
} from "lucide-react";
import { requirePatient } from "@/lib/session";
import { getMoodData, getGoals } from "@/lib/data/engagement";
import { getPatientBookings } from "@/lib/data/bookings";
import { getRecommendedPsychologists } from "@/lib/data/psychologists";
import { MoodCheckIn } from "@/components/patient/mood-check-in";
import { MoodChart } from "@/components/charts/mood-chart";
import { GoalsPanel } from "@/components/patient/goals-panel";
import { RecommendedGrid } from "@/components/patient/recommended-grid";
import { PatientBookingCard } from "@/components/patient/patient-booking-card";
import { EmptyState } from "@/components/empty-state";
import { MOOD_BY_VALUE } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function PatientHomePage() {
  const { patient } = await requirePatient();
  const [mood, goals, bookings, recs] = await Promise.all([
    getMoodData(patient.id),
    getGoals(patient.id),
    getPatientBookings(patient.id),
    getRecommendedPsychologists(patient.id),
  ]);

  const nextAppointment = bookings.upcoming[0];
  const avgMood = mood.avg ? MOOD_BY_VALUE[Math.round(mood.avg)] : null;

  return (
    <div className="animate-fade-in space-y-8">
      {/* Mood-first hero */}
      <MoodCheckIn todayMood={mood.todayMood} />

      {/* Mood insights */}
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2 text-lg">
            <LineChart className="h-5 w-5 text-primary" />
            განწყობის დღიური
          </CardTitle>
          <div className="flex gap-4 text-sm">
            <span className="flex items-center gap-1 text-muted-foreground">
              <Flame className="h-4 w-4 text-amber-500" />
              {mood.streak} დღე ზედიზედ
            </span>
            {avgMood && (
              <span className="hidden items-center gap-1 text-muted-foreground sm:flex">
                {avgMood.emoji} საშუალო
              </span>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <MoodChart series={mood.series} />
        </CardContent>
      </Card>

      {/* Next appointment */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <CalendarHeart className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">შემდეგი შეხვედრა</h2>
        </div>
        {nextAppointment ? (
          <PatientBookingCard booking={nextAppointment} />
        ) : (
          <EmptyState
            icon={CalendarHeart}
            title="ჯერ არ გაქვს დაჯავშნილი შეხვედრა"
            description="იპოვე შენთვის შესაფერისი სპეციალისტი და დაჯავშნე პირველი სესია."
            actionHref="/patient/psychologists"
            actionLabel="ფსიქოლოგის მოძებნა"
          />
        )}
      </section>

      {/* Therapy goals */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Target className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">თერაპიის მიზნები</h2>
        </div>
        <Card>
          <CardContent className="pt-6">
            <GoalsPanel
              goals={goals.map((g) => ({
                id: g.id,
                title: g.title,
                progress: g.progress,
                status: g.status,
              }))}
            />
          </CardContent>
        </Card>
      </section>

      {/* Recommendations */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-xl font-semibold">
            <Sparkles className="h-5 w-5 text-primary" />
            {recs.hasQuestionnaire ? "შენთვის შერჩეული" : "ფსიქოლოგები"}
          </h2>
          <Button asChild variant="ghost" size="sm">
            <Link href="/patient/psychologists">
              ყველა
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {!recs.hasQuestionnaire && (
          <Card className="border-none bg-primary text-primary-foreground">
            <CardContent className="flex flex-col items-start justify-between gap-3 p-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <ClipboardList className="h-7 w-7" />
                <div>
                  <p className="font-semibold">შეავსე კითხვარი</p>
                  <p className="text-sm text-primary-foreground/85">
                    5 მოკლე ნაბიჯი — და მიიღებ შესაბამისობის ქულებს
                  </p>
                </div>
              </div>
              <Button asChild variant="secondary">
                <Link href="/patient/onboarding">დაწყება</Link>
              </Button>
            </CardContent>
          </Card>
        )}

        <RecommendedGrid cards={recs.cards.slice(0, 3)} />
      </section>
    </div>
  );
}
