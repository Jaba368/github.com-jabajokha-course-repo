import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <div className="bg-calm flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <Logo />
      <div>
        <h1 className="text-5xl font-bold">404</h1>
        <p className="mt-2 text-muted-foreground">
          გვერდი ვერ მოიძებნა
        </p>
      </div>
      <Button asChild>
        <Link href="/">მთავარ გვერდზე დაბრუნება</Link>
      </Button>
    </div>
  );
}
