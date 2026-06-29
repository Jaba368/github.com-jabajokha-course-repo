import Link from "next/link";
import { ArrowLeft, CalendarCheck, ClipboardList, History } from "lucide-react";
import { requirePatient } from "@/lib/session";
import { getPatientBookings } from "@/lib/data/bookings";
import { getRecommendedPsychologists } from "@/lib/data/psychologists";
import { PatientBookingCard } from "@/components/patient/patient-booking-card";
import { RecommendedGrid } from "@/components/patient/recommended-grid";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default async function PatientDashboardPage() {
  const { user, patient } = await requirePatient();
  const [{ upcoming, past }, { cards, hasQuestionnaire }] = await Promise.all([
    getPatientBookings(patient.id),
    getRecommendedPsychologists(patient.id),
  ]);

  const firstName = (user.name ?? "").split(" ")[0] || "მომხმარებელო";

  return (
    <div className="animate-fade-in space-y-10">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          გამარჯობა, {firstName} 👋
        </h1>
        <p className="mt-1 text-muted-foreground">
          მოგესალმებით თქვენს პირად სივრცეში
        </p>
      </div>

      {!hasQuestionnaire && (
        <Card className="border-none bg-primary text-primary-foreground">
          <CardContent className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <ClipboardList className="h-8 w-8" />
              <div>
                <h2 className="font-semibold">შეავსეთ კითხვარი</h2>
                <p className="text-sm text-primary-foreground/85">
                  მიიღეთ პერსონალური რეკომენდაციები რამდენიმე წუთში
                </p>
              </div>
            </div>
            <Button asChild variant="secondary">
              <Link href="/patient/onboarding">დაწყება</Link>
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Upcoming */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <CalendarCheck className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">მომავალი შეხვედრები</h2>
        </div>
        {upcoming.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center gap-3 py-10 text-center text-muted-foreground">
              <p>ჯერ არ გაქვთ დაჯავშნილი შეხვედრები</p>
              <Button asChild>
                <Link href="/patient/psychologists">ფსიქოლოგის მოძებნა</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {upcoming.map((b) => (
              <PatientBookingCard key={b.id} booking={b} />
            ))}
          </div>
        )}
      </section>

      {/* Recommended */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            {hasQuestionnaire ? "რეკომენდებული ფსიქოლოგები" : "ფსიქოლოგები"}
          </h2>
          <Button asChild variant="ghost" size="sm">
            <Link href="/patient/psychologists">
              ყველას ნახვა
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <RecommendedGrid cards={cards.slice(0, 3)} />
      </section>

      {/* Past */}
      {past.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-muted-foreground" />
            <h2 className="text-xl font-semibold">წარსული შეხვედრები</h2>
          </div>
          <div className="space-y-3">
            {past.map((b) => (
              <PatientBookingCard key={b.id} booking={b} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
