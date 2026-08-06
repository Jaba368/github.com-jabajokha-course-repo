"use client";

import Link from "next/link";
import {
  CalendarClock,
  Clock,
  Globe,
  Heart,
  Sparkles,
  Target,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { PsychologistCardData } from "@/lib/types";
import {
  APPROACH_LABELS,
  CATEGORY_LABELS,
  SESSION_MODE_LABELS,
  SPECIALTY_LABELS,
} from "@/lib/constants";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { RatingStars } from "@/components/rating-stars";
import { cn } from "@/lib/utils";

const REASON_ICONS: Record<string, LucideIcon> = {
  target: Target,
  globe: Globe,
  clock: Clock,
  wallet: Wallet,
  sparkles: Sparkles,
};

function scoreColor(score: number) {
  if (score >= 85) return "text-emerald-600 bg-emerald-50 border-emerald-200";
  if (score >= 70) return "text-primary bg-primary/10 border-primary/20";
  return "text-amber-600 bg-amber-50 border-amber-200";
}

export function PsychologistCard({
  data,
  isFavorite,
  onToggleFavorite,
  showReasons = true,
}: {
  data: PsychologistCardData;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  showReasons?: boolean;
}) {
  return (
    <Card className="flex h-full flex-col overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="flex flex-1 flex-col p-5">
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16 border">
            {data.photoUrl ? <AvatarImage src={data.photoUrl} alt={data.name} /> : null}
            <AvatarFallback className="text-lg">{data.name.charAt(0)}</AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="truncate font-semibold">{data.name}</h3>
                <p className="truncate text-sm text-muted-foreground">
                  {CATEGORY_LABELS[data.category] ?? "სპეციალისტი"}
                  {data.title ? ` • ${data.title}` : ""}
                </p>
              </div>
              <button
                type="button"
                aria-label="ფავორიტებში დამატება"
                onClick={() => onToggleFavorite(data.id)}
                className="shrink-0 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted"
              >
                <Heart className={cn("h-5 w-5", isFavorite && "fill-rose-500 text-rose-500")} />
              </button>
            </div>
            <div className="mt-1 flex items-center gap-3">
              <RatingStars rating={data.rating} count={data.reviewsCount} />
            </div>
          </div>
        </div>

        {/* Compatibility */}
        {data.compatibility > 0 && (
          <div
            className={cn(
              "mt-3 flex items-center gap-2 rounded-xl border px-3 py-1.5 text-sm font-semibold",
              scoreColor(data.compatibility),
            )}
          >
            <Sparkles className="h-4 w-4" />
            {data.compatibility}% შესაბამისობა
          </div>
        )}

        {/* Why recommended */}
        {showReasons && data.reasons.length > 0 ? (
          <ul className="mt-3 space-y-1.5">
            {data.reasons.map((r, i) => {
              const Icon = REASON_ICONS[r.icon] ?? Sparkles;
              return (
                <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon className="h-4 w-4 shrink-0 text-primary" />
                  {r.text}
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
            {data.shortIntro}
          </p>
        )}

        {/* Specialties (mental health) or service tags (fitness / nutrition) */}
        {data.category === "FITNESS" || data.category === "NUTRITION" ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {data.specialization && (
              <Badge variant="accent">{data.specialization}</Badge>
            )}
            {data.serviceTags.slice(0, 3).map((t) => (
              <Badge key={t} variant="secondary">
                {t}
              </Badge>
            ))}
          </div>
        ) : (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {data.specialties.slice(0, 3).map((s) => (
              <Badge
                key={s}
                variant={data.matchedSpecialties.includes(s) ? "default" : "secondary"}
              >
                {SPECIALTY_LABELS[s] ?? s}
              </Badge>
            ))}
            {data.approaches.slice(0, 1).map((a) => (
              <Badge key={a} variant="accent">
                {APPROACH_LABELS[a]?.split(" (")[0] ?? a}
              </Badge>
            ))}
          </div>
        )}

        <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarClock className="h-4 w-4" />
          {data.nextAvailable
            ? `უახლოესი: ${data.nextAvailable.weekday}, ${data.nextAvailable.time}`
            : "ხელმისაწვდომობა მალე"}
        </div>

        <div className="mt-auto flex items-center justify-between pt-5">
          <div>
            <span className="text-lg font-bold">{data.sessionPrice}₾</span>
            <span className="text-sm text-muted-foreground">
              {" "}/ {SESSION_MODE_LABELS[data.sessionMode] ?? "სესია"}
            </span>
          </div>
          <span className="text-xs text-muted-foreground">
            {data.yearsExperience} წ. გამოცდილება
          </span>
        </div>

        <div className="mt-4 flex gap-2">
          <Button asChild variant="outline" className="flex-1">
            <Link href={`/patient/psychologists/${data.id}`}>პროფილი</Link>
          </Button>
          <Button asChild className="flex-1">
            <Link href={`/patient/booking/${data.id}`}>დაჯავშნა</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
