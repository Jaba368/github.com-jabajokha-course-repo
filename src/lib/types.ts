/** Plain, serializable shapes passed from server components to client UI. */

import type { MatchReason } from "@/lib/matching";

export type NextAvailable = {
  /** ISO date (yyyy-mm-dd) for building booking links */
  dateISO: string;
  dateLabel: string;
  weekday: string;
  time: string;
};

export type PsychologistCardData = {
  id: string;
  name: string;
  photoUrl: string | null;
  title: string | null;
  category: string;
  specialization: string | null;
  serviceTags: string[];
  shortIntro: string;
  specialties: string[];
  languages: string[];
  approaches: string[];
  yearsExperience: number;
  sessionPrice: number;
  sessionMode: string;
  rating: number;
  reviewsCount: number;
  gender: string;
  compatibility: number; // 0..100
  matchedSpecialties: string[];
  reasons: MatchReason[];
  nextAvailable: NextAvailable | null;
};
