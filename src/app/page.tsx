import Link from "next/link";
import {
  ArrowLeft,
  CalendarCheck,
  HeartHandshake,
  Lock,
  ShieldCheck,
  Sparkles,
  UserSearch,
  Video,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: UserSearch,
    title: "მორგებული შერჩევა",
    text: "უპასუხე რამდენიმე კითხვას და მიიღე შენთვის შესაფერისი სპეციალისტების რეკომენდაცია.",
  },
  {
    icon: CalendarCheck,
    title: "მარტივი ჯავშანი",
    text: "აირჩიე თარიღი და დრო რამდენიმე შეხებით — ყველაფერი ერთ სივრცეში.",
  },
  {
    icon: Video,
    title: "ონლაინ სესია",
    text: "შეხვედრა ტარდება პირდაპირ აპლიკაციაში, კონფიდენციალურ ვიდეო ოთახში.",
  },
  {
    icon: ShieldCheck,
    title: "პრივატულობა",
    text: "შენი მონაცემები დაცულია. სესია პირადი და კონფიდენციალურია.",
  },
];

export default function LandingPage() {
  return (
    <div className="bg-calm min-h-screen">
      <header className="container flex h-16 items-center justify-between">
        <Logo />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild variant="ghost" className="hidden sm:inline-flex">
            <Link href="/patient/login">შესვლა</Link>
          </Button>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="container flex flex-col items-center pt-12 pb-8 text-center md:pt-20">
          <Badge variant="accent" className="mb-5 gap-1.5 px-3 py-1">
            <Sparkles className="h-3.5 w-3.5" />
            ფსიქოლოგიური დახმარება ხელმისაწვდომია
          </Badge>
          <h1 className="max-w-3xl text-balance text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            იპოვე შენი ფსიქოლოგი და დაჯავშნე{" "}
            <span className="text-primary">პირადი ონლაინ სესია</span>
          </h1>
          <p className="mt-5 max-w-xl text-balance text-base text-muted-foreground md:text-lg">
            PsyConnect გეხმარება იპოვო შენთვის შესაფერისი სპეციალისტი მარტივად,
            უსაფრთხოდ და კონფიდენციალურად.
          </p>

          {/* Two role entry points */}
          <div className="mt-10 grid w-full max-w-3xl gap-4 sm:grid-cols-2">
            <RoleCard
              tone="primary"
              icon={<UserSearch className="h-6 w-6" />}
              title="ვეძებ ფსიქოლოგს"
              description="მინდა ვიპოვო სპეციალისტი და დავჯავშნო სესია"
              registerHref="/patient/register"
              loginHref="/patient/login"
              registerLabel="დაწყება"
            />
            <RoleCard
              tone="secondary"
              icon={<HeartHandshake className="h-6 w-6" />}
              title="მე ვარ ფსიქოლოგი"
              description="მინდა მივიღო პაციენტები და ვმართო ჯავშნები"
              registerHref="/psychologist/register"
              loginHref="/psychologist/login"
              registerLabel="რეგისტრაცია"
            />
          </div>

          <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <Lock className="h-4 w-4" />
            დაცული კავშირი · კონფიდენციალური · მხოლოდ ონლაინ
          </p>
        </section>

        {/* Features */}
        <section className="container py-14">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <Card key={f.title} className="border-none bg-card/70 shadow-sm">
                <CardHeader>
                  <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <CardTitle className="text-base">{f.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{f.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Privacy band */}
        <section className="container pb-16">
          <Card className="overflow-hidden border-none bg-primary text-primary-foreground">
            <CardContent className="flex flex-col items-center gap-4 p-10 text-center">
              <ShieldCheck className="h-10 w-10" />
              <h2 className="text-2xl font-semibold">
                შენი სიმშვიდე ჩვენი პრიორიტეტია
              </h2>
              <p className="max-w-xl text-primary-foreground/85">
                ყველა სესია პირადი და კონფიდენციალურია. გადადგი პირველი ნაბიჯი
                შენი ფსიქიკური ჯანმრთელობისკენ დღესვე.
              </p>
              <Button asChild size="lg" variant="secondary" className="mt-2">
                <Link href="/patient/register">
                  დაიწყე ახლა
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="border-t">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-sm text-muted-foreground sm:flex-row">
          <Logo />
          <p>© {new Date().getFullYear()} PsyConnect · დემო ვერსია</p>
        </div>
      </footer>
    </div>
  );
}

function RoleCard({
  tone,
  icon,
  title,
  description,
  registerHref,
  loginHref,
  registerLabel,
}: {
  tone: "primary" | "secondary";
  icon: React.ReactNode;
  title: string;
  description: string;
  registerHref: string;
  loginHref: string;
  registerLabel: string;
}) {
  return (
    <Card className="group relative overflow-hidden text-right transition-shadow hover:shadow-md">
      <CardHeader>
        <span
          className={
            tone === "primary"
              ? "mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground"
              : "mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground"
          }
        >
          {icon}
        </span>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex gap-2">
        <Button asChild className="flex-1" variant={tone === "primary" ? "default" : "secondary"}>
          <Link href={registerHref}>{registerLabel}</Link>
        </Button>
        <Button asChild variant="outline" className="flex-1">
          <Link href={loginHref}>შესვლა</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
