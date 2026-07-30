import { CalendarHeart, History } from "lucide-react";
import { requirePatient } from "@/lib/session";
import { getPatientBookings } from "@/lib/data/bookings";
import { PatientBookingCard } from "@/components/patient/patient-booking-card";
import { EmptyState } from "@/components/empty-state";

export default async function AppointmentsPage() {
  const { patient } = await requirePatient();
  const { upcoming, past } = await getPatientBookings(patient.id);

  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          ჩემი შეხვედრები
        </h1>
        <p className="mt-1 text-muted-foreground">
          მართე შენი სესიები და დაუბრუნდი წარსულ შეხვედრებს
        </p>
      </div>

      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <CalendarHeart className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold">მომავალი</h2>
        </div>
        {upcoming.length === 0 ? (
          <EmptyState
            icon={CalendarHeart}
            title="მომავალი შეხვედრები არ გაქვს"
            description="დაჯავშნე სესია შენთვის შერჩეულ სპეციალისტთან."
            actionHref="/patient/psychologists"
            actionLabel="ფსიქოლოგის მოძებნა"
          />
        ) : (
          <div className="space-y-3">
            {upcoming.map((b) => (
              <PatientBookingCard key={b.id} booking={b} />
            ))}
          </div>
        )}
      </section>

      {past.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-muted-foreground" />
            <h2 className="text-lg font-semibold">წარსული</h2>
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
