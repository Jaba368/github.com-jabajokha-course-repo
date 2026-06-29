"use client";

import * as React from "react";
import { Heart, Search, SlidersHorizontal } from "lucide-react";
import type { PsychologistCardData } from "@/lib/types";
import { SPECIALTIES, SPECIALTY_LABELS } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PsychologistCard } from "@/components/patient/psychologist-card";
import { useFavorites } from "@/components/patient/use-favorites";
import { cn } from "@/lib/utils";

export function PsychologistBrowser({
  cards,
}: {
  cards: PsychologistCardData[];
}) {
  const { favorites, toggle, ready } = useFavorites();
  const [query, setQuery] = React.useState("");
  const [activeSpecialty, setActiveSpecialty] = React.useState<string | null>(
    null,
  );
  const [onlyFavorites, setOnlyFavorites] = React.useState(false);

  const filtered = React.useMemo(() => {
    return cards.filter((c) => {
      if (onlyFavorites && !favorites.includes(c.id)) return false;
      if (activeSpecialty && !c.specialties.includes(activeSpecialty))
        return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const haystack = [
          c.name,
          c.title ?? "",
          c.shortIntro,
          ...c.specialties.map((s) => SPECIALTY_LABELS[s] ?? s),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [cards, query, activeSpecialty, onlyFavorites, favorites]);

  return (
    <div>
      {/* Search + favorites toggle */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ძებნა სახელით ან სპეციალიზაციით..."
            className="pr-10"
          />
        </div>
        <Button
          type="button"
          variant={onlyFavorites ? "default" : "outline"}
          onClick={() => setOnlyFavorites((v) => !v)}
        >
          <Heart className={cn("h-4 w-4", onlyFavorites && "fill-current")} />
          ფავორიტები
        </Button>
      </div>

      {/* Specialty filter chips */}
      <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1">
        <SlidersHorizontal className="h-4 w-4 shrink-0 text-muted-foreground" />
        <button type="button" onClick={() => setActiveSpecialty(null)}>
          <Badge
            variant={activeSpecialty === null ? "default" : "outline"}
            className="cursor-pointer whitespace-nowrap"
          >
            ყველა
          </Badge>
        </button>
        {SPECIALTIES.map((s) => (
          <button
            type="button"
            key={s.key}
            onClick={() =>
              setActiveSpecialty((cur) => (cur === s.key ? null : s.key))
            }
          >
            <Badge
              variant={activeSpecialty === s.key ? "default" : "outline"}
              className="cursor-pointer whitespace-nowrap"
            >
              {s.label}
            </Badge>
          </button>
        ))}
      </div>

      {/* Results */}
      <p className="mt-5 text-sm text-muted-foreground">
        ნაპოვნია {filtered.length} სპეციალისტი
      </p>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed py-16 text-center text-muted-foreground">
          შედეგი ვერ მოიძებნა. სცადეთ სხვა ფილტრი.
        </div>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <PsychologistCard
              key={c.id}
              data={c}
              isFavorite={ready && favorites.includes(c.id)}
              onToggleFavorite={toggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}
