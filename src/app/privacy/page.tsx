import Link from "next/link";
import { ArrowRight, Eye, Lock, ServerCog, ShieldCheck, UserCheck } from "lucide-react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Card, CardContent } from "@/components/ui/card";

const points = [
  {
    icon: UserCheck,
    title: "მხოლოდ თქვენ და თქვენი ფსიქოლოგი",
    text: "სესიაზე წვდომა აქვთ მხოლოდ ჯავშნის ორ მონაწილეს. სხვა მომხმარებელი ვერ შემოვა თქვენს ვიდეო ოთახში.",
  },
  {
    icon: Lock,
    title: "პირადი ჩანაწერები",
    text: "განწყობის დღიური, მიზნები და სესიის რეფლექსია ჩანს მხოლოდ თქვენთვის — ფსიქოლოგი მათ ვერ ხედავს.",
  },
  {
    icon: Eye,
    title: "კითხვარი არ არის დიაგნოზი",
    text: "კითხვარის პასუხები გამოიყენება მხოლოდ შესაფერისი სპეციალისტის შესარჩევად და არ წარმოადგენს სამედიცინო დასკვნას.",
  },
  {
    icon: ShieldCheck,
    title: "დაცული კავშირი",
    text: "აპლიკაცია მუშაობს დაშიფრულ HTTPS კავშირზე. ვიდეო ზარისთვის გამოიყენება მესამე მხარის სერვისი (Jitsi).",
  },
];

export default function PrivacyPage() {
  return (
    <div className="bg-calm min-h-screen">
      <header className="container flex h-16 items-center justify-between">
        <Logo />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/"
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            მთავარი
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <main className="container max-w-3xl py-10">
        <div className="mb-8 text-center">
          <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <ShieldCheck className="h-7 w-7" />
          </span>
          <h1 className="text-3xl font-bold tracking-tight">კონფიდენციალურობა</h1>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            თქვენი სიმშვიდე და პრივატულობა ჩვენი პრიორიტეტია. აი როგორ ვუფრთხილდებით
            თქვენს მონაცემებს.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {points.map((p) => (
            <Card key={p.title}>
              <CardContent className="p-5">
                <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <p.icon className="h-5 w-5" />
                </span>
                <h2 className="font-semibold">{p.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Honest demo disclosure */}
        <Card className="mt-6 border-amber-200 bg-amber-50/60 dark:border-amber-900/40 dark:bg-amber-950/20">
          <CardContent className="flex gap-3 p-5">
            <ServerCog className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div className="text-sm">
              <p className="font-semibold text-amber-800 dark:text-amber-300">
                გულწრფელად — ეს არის დემო
              </p>
              <p className="mt-1 text-amber-800/80 dark:text-amber-200/70">
                PsyConnect არის სადემონსტრაციო MVP. მონაცემები ინახება ლოკალურ
                დემო ბაზაში, ვიდეო ზარი მუშაობს საჯარო Jitsi სერვერზე და ჩატის
                პანელი ლოკალურია. ჩვენ არ ვამბობთ, რომ დანერგილია სრული
                end-to-end დაშიფვრა. რეალურ პროდუქტში დაემატება დაცული
                ინფრასტრუქტურა, ავტორიზაციის გაძლიერება და მონაცემთა შიფრაცია.
              </p>
            </div>
          </CardContent>
        </Card>

        <p className="mt-8 flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
          <Lock className="h-4 w-4" />
          კონფიდენციალური · დაცული კავშირი · მხოლოდ თქვენ და თქვენი ფსიქოლოგი
        </p>
      </main>
    </div>
  );
}
