"use client";

import type { PsychologistCardData } from "@/lib/types";
import { PsychologistCard } from "@/components/patient/psychologist-card";
import { useFavorites } from "@/components/patient/use-favorites";

export function RecommendedGrid({ cards }: { cards: PsychologistCardData[] }) {
  const { favorites, toggle, ready } = useFavorites();
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => (
        <PsychologistCard
          key={c.id}
          data={c}
          isFavorite={ready && favorites.includes(c.id)}
          onToggleFavorite={toggle}
        />
      ))}
    </div>
  );
}
