/**
 * Central source of truth for domain constants and their Georgian labels.
 * Keeping keys in English (stable, queryable) while exposing Georgian display
 * labels keeps the data layer clean and the UI fully localized.
 */

export const ROLES = {
  PATIENT: "PATIENT",
  PSYCHOLOGIST: "PSYCHOLOGIST",
} as const;
export type Role = (typeof ROLES)[keyof typeof ROLES];

export const BOOKING_STATUS = {
  PENDING: "PENDING",
  CONFIRMED: "CONFIRMED",
  COMPLETED: "COMPLETED",
  CANCELLED: "CANCELLED",
} as const;
export type BookingStatus = (typeof BOOKING_STATUS)[keyof typeof BOOKING_STATUS];

export const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  PENDING: "მოლოდინში",
  CONFIRMED: "დადასტურებული",
  COMPLETED: "დასრულებული",
  CANCELLED: "გაუქმებული",
};

/** Specialty / "what are you struggling with" options. Shared keys for matching. */
export const SPECIALTIES = [
  { key: "anxiety", label: "შფოთვა" },
  { key: "depression", label: "დეპრესია" },
  { key: "stress", label: "სტრესი" },
  { key: "relationship", label: "ურთიერთობები" },
  { key: "family", label: "ოჯახური ურთიერთობები" },
  { key: "career", label: "კარიერა" },
  { key: "selfEsteem", label: "თვითშეფასება" },
  { key: "sleep", label: "ძილის პრობლემები" },
  { key: "trauma", label: "ტრავმა" },
  { key: "other", label: "სხვა" },
] as const;

export type SpecialtyKey = (typeof SPECIALTIES)[number]["key"];

export const SPECIALTY_LABELS: Record<string, string> = Object.fromEntries(
  SPECIALTIES.map((s) => [s.key, s.label]),
);

export const FREQUENCIES = [
  { key: "RARELY", label: "იშვიათად" },
  { key: "SOMETIMES", label: "ხანდახან" },
  { key: "OFTEN", label: "ხშირად" },
  { key: "EVERYDAY", label: "ყოველდღე" },
] as const;

export const GENDERS = [
  { key: "MALE", label: "მამაკაცი" },
  { key: "FEMALE", label: "ქალი" },
] as const;

export const GENDER_PREFERENCES = [
  { key: "MALE", label: "მამაკაცი" },
  { key: "FEMALE", label: "ქალი" },
  { key: "ANY", label: "არ აქვს მნიშვნელობა" },
] as const;

export const GENDER_LABELS: Record<string, string> = {
  MALE: "მამაკაცი",
  FEMALE: "ქალი",
  ANY: "არ აქვს მნიშვნელობა",
};

export const LANGUAGES = [
  { key: "ka", label: "ქართული" },
  { key: "en", label: "ინგლისური" },
  { key: "ru", label: "რუსული" },
] as const;

export const LANGUAGE_LABELS: Record<string, string> = Object.fromEntries(
  LANGUAGES.map((l) => [l.key, l.label]),
);

export const AGE_GROUPS = [
  { key: "teen", label: "13–17 წელი" },
  { key: "youngAdult", label: "18–25 წელი" },
  { key: "adult", label: "26–40 წელი" },
  { key: "midAge", label: "41–60 წელი" },
  { key: "senior", label: "60+ წელი" },
] as const;

export const AGE_GROUP_LABELS: Record<string, string> = Object.fromEntries(
  AGE_GROUPS.map((a) => [a.key, a.label]),
);

/** Day-of-week labels keyed by JS getDay() (0 = Sunday). */
export const WEEKDAYS = [
  { value: 1, label: "ორშაბათი", short: "ორ" },
  { value: 2, label: "სამშაბათი", short: "სამ" },
  { value: 3, label: "ოთხშაბათი", short: "ოთხ" },
  { value: 4, label: "ხუთშაბათი", short: "ხუთ" },
  { value: 5, label: "პარასკევი", short: "პარ" },
  { value: 6, label: "შაბათი", short: "შაბ" },
  { value: 0, label: "კვირა", short: "კვ" },
] as const;

export const WEEKDAY_LABELS: Record<number, string> = Object.fromEntries(
  WEEKDAYS.map((d) => [d.value, d.label]),
);

export const MONTHS_KA = [
  "იანვარი",
  "თებერვალი",
  "მარტი",
  "აპრილი",
  "მაისი",
  "ივნისი",
  "ივლისი",
  "აგვისტო",
  "სექტემბერი",
  "ოქტომბერი",
  "ნოემბერი",
  "დეკემბერი",
];

/** Default session length in minutes used to generate slots. */
export const SESSION_DURATION_MINUTES = 50;
