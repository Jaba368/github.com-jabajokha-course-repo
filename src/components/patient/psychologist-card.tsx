"use client";

import Link from "next/link";
import { CalendarClock, Globe, Heart, Sparkles } from "lucide-react";
import type { PsychologistCardData } from "@/lib/types";
import {
  LANGUAGE_LABELS,
  SPECIALTY_LABELS,
} from "@/lib/constants";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { RatingStars } from "@/components/rating-stars";
import { cn } from "@/lib/utils";

export function PsychologistCard({
  data,
  isFavorite,
  onToggleFavorite,
}: {
  data: PsychologistCardData;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}) {
  return (
    <Card className="flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md">
      <CardContent className="flex flex-1 flex-col p-5">
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16 border">
            {data.photoUrl ? (
              <AvatarImage src={data.photoUrl} alt={data.name} />
            ) : null}
            <AvatarFallback className="text-lg">
              {data.name.charAt(0)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="truncate font-semibold">{data.name}</h3>
                {data.title && (
                  <p className="truncate text-sm text-muted-foreground">
                    {data.title}
                  </p>
                )}
              </div>
              <button
                type="button"
                aria-label="ფავორიტებში დამატება"
                onClick={() => onToggleFavorite(data.id)}
                className="shrink-0 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted"
              >
                <Heart
                  className={cn(
                    "h-5 w-5",
                    isFavorite && "fill-rose-500 text-rose-500",
                  )}
                />
              </button>
            </div>
            <div className="mt-1">
              <RatingStars rating={data.rating} count={data.reviewsCount} />
            </div>
          </div>
        </div>

        <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
          {data.shortIntro}
        </p>

        {data.matchedSpecialties.length > 0 && (
          <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            შეესაბამება თქვენს საჭიროებებს
          </div>
        )}

        <div className="mt-3 flex flex-wrap gap-1.5">
          {data.specialties.slice(0, 3).map((s) => (
            <Badge
              key={s}
              variant={
                data.matchedSpecialties.includes(s) ? "default" : "secondary"
              }
            >
              {SPECIALTY_LABELS[s] ?? s}
            </Badge>
          ))}
          {data.specialties.length > 3 && (
            <Badge variant="outline">+{data.specialties.length - 3}</Badge>
          )}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <Globe className="h-4 w-4" />
            {data.languages.map((l) => LANGUAGE_LABELS[l] ?? l).join(" · ")}
          </span>
          <span className="flex items-center gap-2">
            <CalendarClock className="h-4 w-4" />
            {data.nextAvailable
              ? `უახლოესი: ${data.nextAvailable.weekday}, ${data.nextAvailable.time}`
              : "ხელმისაწვდომობა მალე"}
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-5">
          <div>
            <span className="text-lg font-bold">{data.sessionPrice}₾</span>
            <span className="text-sm text-muted-foreground"> / სესია</span>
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
