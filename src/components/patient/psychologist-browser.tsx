"use client";

import * as React from "react";
import {
  Brain,
  Dumbbell,
  Heart,
  LayoutGrid,
  MessagesSquare,
  Salad,
  Search,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { PsychologistCardData } from "@/lib/types";
import {
  APPROACHES,
  LANGUAGES,
  SPECIALIST_CATEGORIES,
  SPECIALTIES,
  SPECIALTY_LABELS,
} from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PsychologistCard } from "@/components/patient/psychologist-card";
import { useFavorites } from "@/components/patient/use-favorites";
import { cn } from "@/lib/utils";

const ANY = "any";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  PSYCHOLOGIST: Brain,
  PSYCHOTHERAPIST: MessagesSquare,
  FITNESS: Dumbbell,
  NUTRITION: Salad,
};

export function PsychologistBrowser({ cards }: { cards: PsychologistCardData[] }) {
  const { favorites, toggle, ready } = useFavorites();
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<string | null>(null);
  const [specialty, setSpecialty] = React.useState<string | null>(null);
  const [approach, setApproach] = React.useState(ANY);
  const [language, setLanguage] = React.useState(ANY);
  const [maxPrice, setMaxPrice] = React.useState(ANY);
  const [minExp, setMinExp] = React.useState(ANY);
  const [highMatch, setHighMatch] = React.useState(false);
  const [onlyFavorites, setOnlyFavorites] = React.useState(false);

  // Counts per category for the side rail.
  const counts = React.useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of cards) map[c.category] = (map[c.category] ?? 0) + 1;
    return map;
  }, [cards]);

  const filtered = React.useMemo(() => {
    return cards.filter((c) => {
      if (onlyFavorites && !favorites.includes(c.id)) return false;
      if (category && c.category !== category) return false;
      if (specialty && !c.specialties.includes(specialty)) return false;
      if (approach !== ANY && !c.approaches.includes(approach)) return false;
      if (language !== ANY && !c.languages.includes(language)) return false;
      if (maxPrice !== ANY && c.sessionPrice > Number(maxPrice)) return false;
      if (minExp !== ANY && c.yearsExperience < Number(minExp)) return false;
      if (highMatch && c.compatibility < 80) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const hay = [
          c.name,
          c.title ?? "",
          c.specialization ?? "",
          c.shortIntro,
          ...c.specialties.map((s) => SPECIALTY_LABELS[s] ?? s),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    cards, favorites, onlyFavorites, category, specialty, approach, language,
    maxPrice, minExp, highMatch, query,
  ]);

  // Mental-health filters only make sense for psychologist-type categories.
  const showMhFilters =
    category === null ||
    category === "PSYCHOLOGIST" ||
    category === "PSYCHOTHERAPIST";

  // Clear mental-health filters when moving to a non-MH category so results
  // don't get filtered down to zero.
  function selectCategory(key: string | null) {
    setCategory(key);
    if (key === "FITNESS" || key === "NUTRITION") {
      setSpecialty(null);
      setApproach(ANY);
    }
  }

  const rail = (
    <CategoryRail
      category={category}
      counts={counts}
      total={cards.length}
      onSelect={selectCategory}
    />
  );

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
      {/* Desktop side rail */}
      <aside className="hidden shrink-0 lg:block lg:w-56 lg:sticky lg:top-20">
        {rail}
      </aside>

      <div className="min-w-0 flex-1">
        {/* Mobile category rail (horizontal) */}
        <div className="lg:hidden">{rail}</div>

        {/* Search + toggles */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row lg:mt-0">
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
            variant={highMatch ? "default" : "outline"}
            onClick={() => setHighMatch((v) => !v)}
          >
            <Sparkles className={cn("h-4 w-4", highMatch && "fill-current")} />
            მაღალი შესაბამისობა
          </Button>
          <Button
            type="button"
            variant={onlyFavorites ? "default" : "outline"}
            onClick={() => setOnlyFavorites((v) => !v)}
          >
            <Heart className={cn("h-4 w-4", onlyFavorites && "fill-current")} />
            ფავორიტები
          </Button>
        </div>

        {/* Secondary filters */}
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {showMhFilters && (
            <FilterSelect
              value={approach}
              onValueChange={setApproach}
              placeholder="მიდგომა"
              options={APPROACHES.map((a) => ({ key: a.key, label: a.label.split(" (")[0] }))}
            />
          )}
          <FilterSelect value={language} onValueChange={setLanguage} placeholder="ენა" options={LANGUAGES} />
          <FilterSelect
            value={maxPrice}
            onValueChange={setMaxPrice}
            placeholder="ფასი"
            options={[
              { key: "60", label: "≤ 60₾" },
              { key: "90", label: "≤ 90₾" },
              { key: "120", label: "≤ 120₾" },
            ]}
          />
          <FilterSelect
            value={minExp}
            onValueChange={setMinExp}
            placeholder="გამოცდილება"
            options={[
              { key: "3", label: "3+ წელი" },
              { key: "5", label: "5+ წელი" },
              { key: "10", label: "10+ წელი" },
            ]}
          />
        </div>

        {/* Specialty chips (mental health only) */}
        {showMhFilters && (
          <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
            <button type="button" onClick={() => setSpecialty(null)}>
              <Badge
                variant={specialty === null ? "default" : "outline"}
                className="cursor-pointer whitespace-nowrap"
              >
                ყველა თემა
              </Badge>
            </button>
            {SPECIALTIES.map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() => setSpecialty((cur) => (cur === s.key ? null : s.key))}
              >
                <Badge
                  variant={specialty === s.key ? "default" : "outline"}
                  className="cursor-pointer whitespace-nowrap"
                >
                  {s.label}
                </Badge>
              </button>
            ))}
          </div>
        )}

        <p className="mt-5 text-sm text-muted-foreground">
          ნაპოვნია {filtered.length} სპეციალისტი
        </p>

        {filtered.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed py-16 text-center text-muted-foreground">
            შედეგი ვერ მოიძებნა. სცადეთ სხვა ფილტრი.
          </div>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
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
    </div>
  );
}

function CategoryRail({
  category,
  counts,
  total,
  onSelect,
}: {
  category: string | null;
  counts: Record<string, number>;
  total: number;
  onSelect: (key: string | null) => void;
}) {
  const items = [
    { key: null as string | null, label: "ყველა", icon: LayoutGrid, count: total },
    ...SPECIALIST_CATEGORIES.map((c) => ({
      key: c.key as string | null,
      label: c.plural,
      icon: CATEGORY_ICONS[c.key] ?? LayoutGrid,
      count: counts[c.key] ?? 0,
    })),
  ];

  return (
    <>
      {/* label only on desktop */}
      <p className="mb-2 hidden px-1 text-xs font-medium uppercase tracking-wide text-muted-foreground lg:block">
        კატეგორია
      </p>
      <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
        {items.map((item) => {
          const active = category === item.key;
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => onSelect(item.key)}
              className={cn(
                "flex shrink-0 items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors lg:w-full lg:border-transparent",
                active
                  ? "border-primary bg-primary/10 text-primary lg:border-transparent"
                  : "border-border text-muted-foreground hover:bg-muted hover:text-foreground lg:border-transparent",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap lg:flex-1 lg:text-left">
                {item.label}
              </span>
              <span
                className={cn(
                  "ml-1 rounded-full px-1.5 text-xs tabular-nums",
                  active ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground",
                )}
              >
                {item.count}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

function FilterSelect({
  value,
  onValueChange,
  placeholder,
  options,
}: {
  value: string;
  onValueChange: (v: string) => void;
  placeholder: string;
  options: readonly { key: string; label: string }[];
}) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ANY}>{placeholder}: ყველა</SelectItem>
        {options.map((o) => (
          <SelectItem key={o.key} value={o.key}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
