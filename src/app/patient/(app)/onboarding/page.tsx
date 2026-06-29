import { QuestionnaireForm } from "@/components/patient/questionnaire-form";

export default function OnboardingPage() {
  return (
    <div className="animate-fade-in">
      <div className="mx-auto mb-6 max-w-2xl text-center">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          მოგვიყევით თქვენ შესახებ
        </h1>
        <p className="mt-2 text-muted-foreground">
          რამდენიმე კითხვაზე პასუხი დაგვეხმარება შემოგთავაზოთ შესაფერისი
          სპეციალისტები. პასუხები კონფიდენციალურია.
        </p>
      </div>
      <QuestionnaireForm />
    </div>
  );
}
