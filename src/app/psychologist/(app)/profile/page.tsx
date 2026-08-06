import { requirePsychologist } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { parseStringArray } from "@/lib/serializers";
import { ProfileForm } from "@/components/psychologist/profile-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function PsychologistProfilePage() {
  const { user, psychologist } = await requirePsychologist();
  const fresh = await prisma.psychologist.findUnique({
    where: { id: psychologist.id },
  });
  if (!fresh) return null;

  const specialties = parseStringArray(fresh.specialties);
  const languages = parseStringArray(fresh.languages);
  const approaches = parseStringArray(fresh.approaches);

  // Profile completion progress (nice-to-have).
  const checks = [
    Boolean(fresh.photoUrl),
    Boolean(fresh.title),
    Boolean(fresh.shortIntro),
    Boolean(fresh.about),
    Boolean(fresh.myApproach),
    Boolean(fresh.education),
    specialties.length > 0,
    approaches.length > 0,
    languages.length > 0,
    fresh.yearsExperience > 0,
    fresh.sessionPrice > 0,
  ];
  const completion = Math.round(
    (checks.filter(Boolean).length / checks.length) * 100,
  );

  return (
    <div className="animate-fade-in mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          ჩემი პროფილი
        </h1>
        <p className="mt-1 text-muted-foreground">
          სრული პროფილი ეხმარება პაციენტებს თქვენი არჩევისას
        </p>
      </div>

      <Card>
        <CardContent className="p-5">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium">პროფილის შევსება</span>
            <span className="text-muted-foreground">{completion}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${completion}%` }}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>პროფილის რედაქტირება</CardTitle>
          <CardDescription>
            ეს ინფორმაცია ჩანს პაციენტებისთვის თქვენს გვერდზე.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ProfileForm
            name={user.name ?? "ფსიქოლოგი"}
            defaultValues={{
              title: fresh.title ?? "",
              shortIntro: fresh.shortIntro ?? "",
              about: fresh.about ?? "",
              myApproach: fresh.myApproach ?? "",
              whoIWorkWith: fresh.whoIWorkWith ?? "",
              howSessions: fresh.howSessions ?? "",
              introVideoUrl: fresh.introVideoUrl ?? "",
              education: fresh.education ?? "",
              photoUrl: fresh.photoUrl ?? "",
              gender: (fresh.gender as "MALE" | "FEMALE") ?? "FEMALE",
              category:
                (fresh.category as
                  | "PSYCHOLOGIST"
                  | "PSYCHOTHERAPIST"
                  | "FITNESS"
                  | "NUTRITION") ?? "PSYCHOLOGIST",
              specialization: fresh.specialization ?? "",
              serviceTags: parseStringArray(fresh.serviceTags),
              sessionMode: (fresh.sessionMode as "ONLINE" | "OFFLINE" | "BOTH") ?? "ONLINE",
              specialties,
              languages,
              approaches,
              yearsExperience: fresh.yearsExperience,
              sessionPrice: fresh.sessionPrice,
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
