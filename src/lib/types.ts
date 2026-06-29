/** Plain, serializable shapes passed from server components to client UI. */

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
  shortIntro: string;
  specialties: string[];
  languages: string[];
  yearsExperience: number;
  sessionPrice: number;
  rating: number;
  reviewsCount: number;
  gender: string;
  matchedSpecialties: string[];
  nextAvailable: NextAvailable | null;
};
