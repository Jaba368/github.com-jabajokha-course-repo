"use client";

import * as React from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * App-level error boundary. The most common demo failure is a database that
 * is out of date after a schema change — so we surface a clear, friendly hint
 * to reseed instead of a blank crash.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    // Log for developers; users see the friendly card below.
    console.error(error);
  }, [error]);

  const looksLikeDb =
    /prisma|column|table|database|no such|P20\d\d/i.test(error.message);

  return (
    <div className="bg-calm flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
        <AlertTriangle className="h-8 w-8" />
      </span>
      <div className="max-w-md">
        <h1 className="text-2xl font-bold">დაფიქსირდა შეცდომა</h1>
        <p className="mt-2 text-muted-foreground">
          {looksLikeDb
            ? "სავარაუდოდ ბაზა არ არის განახლებული. ტერმინალში გაუშვით ბრძანება და თავიდან ცადეთ:"
            : "რაღაც არ დაიტვირთა. სცადეთ თავიდან."}
        </p>
        {looksLikeDb && (
          <pre className="mt-3 rounded-xl bg-muted px-4 py-3 text-left text-sm">
            npm run db:reset
          </pre>
        )}
      </div>
      <div className="flex gap-2">
        <Button onClick={() => reset()}>
          <RefreshCw className="h-4 w-4" />
          თავიდან ცდა
        </Button>
        <Button asChild variant="outline">
          <Link href="/">მთავარი</Link>
        </Button>
      </div>
    </div>
  );
}
