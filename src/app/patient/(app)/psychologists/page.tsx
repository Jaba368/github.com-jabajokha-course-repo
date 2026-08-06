import Link from "next/link";
import { ClipboardList, Trophy } from "lucide-react";
import { requirePatient } from "@/lib/session";
import { getRecommendedPsychologists } from "@/lib/data/psychologists";
import { PsychologistBrowser } from "@/components/patient/psychologist-browser";
import { RecommendedGrid } from "@/components/patient/recommended-grid";
import { Button } from "@/components/ui/button";

export default async function PsychologistsPage() {
  const { patient } = await requirePatient();
  const { cards, hasQuestionnaire } = await getRecommendedPsychologists(patient.id);

  return (
    <div className="animate-fade-in space-y-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            სპეციალისტები
          </h1>
          <p className="mt-1 text-muted-foreground">
            {hasQuestionnaire
              ? "ფსიქოლოგები პირველ რიგში — დალაგებულია შესაბამისობის მიხედვით"
              : "ფსიქოლოგები, ფსიქოთერაპევტები, ფიტნეს მწვრთნელები და ნუტრიციოლოგები"}
          </p>
        </div>
        {!hasQuestionnaire && (
          <Button asChild variant="outline">
            <Link href="/patient/onboarding">
              <ClipboardList className="h-4 w-4" />
              კითხვარის შევსება
            </Link>
          </Button>
        )}
      </div>

      {hasQuestionnaire && cards.length > 0 && (
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <Trophy className="h-5 w-5 text-amber-500" />
            საუკეთესო შესაბამისობა
          </h2>
          <RecommendedGrid cards={cards.slice(0, 3)} />
        </section>
      )}

      <section className="space-y-3">
        {hasQuestionnaire && (
          <h2 className="text-lg font-semibold">ყველა სპეციალისტი</h2>
        )}
        <PsychologistBrowser cards={cards} />
      </section>
    </div>
  );
}
