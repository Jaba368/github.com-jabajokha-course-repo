import Link from "next/link";
import { ClipboardList } from "lucide-react";
import { requirePatient } from "@/lib/session";
import { getRecommendedPsychologists } from "@/lib/data/psychologists";
import { PsychologistBrowser } from "@/components/patient/psychologist-browser";
import { Button } from "@/components/ui/button";

export default async function PsychologistsPage() {
  const { patient } = await requirePatient();
  const { cards, hasQuestionnaire } = await getRecommendedPsychologists(
    patient.id,
  );

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {hasQuestionnaire ? "თქვენი რეკომენდაციები" : "ფსიქოლოგები"}
          </h1>
          <p className="mt-1 text-muted-foreground">
            {hasQuestionnaire
              ? "შერჩეულია თქვენი პასუხების მიხედვით"
              : "შეავსეთ კითხვარი უკეთესი რეკომენდაციებისთვის"}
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

      <PsychologistBrowser cards={cards} />
    </div>
  );
}
