/**
 * Central source of truth for domain constants and their Georgian labels.
 * Keys stay in English (stable, queryable); the UI reads the Georgian labels.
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

/**
 * The four professional categories offered on the platform. Psychologists stay
 * primary (sortOrder 0) and lead the specialists list.
 */
export const SPECIALIST_CATEGORIES = [
  { key: "PSYCHOLOGIST", label: "ფსიქოლოგი", plural: "ფსიქოლოგები", primary: true },
  { key: "PSYCHOTHERAPIST", label: "ფსიქოთერაპევტი", plural: "ფსიქოთერაპევტები", primary: false },
  { key: "FITNESS", label: "ფიტნეს მწვრთნელი", plural: "ფიტნეს მწვრთნელები", primary: false },
  { key: "NUTRITION", label: "ნუტრიციოლოგი", plural: "ნუტრიციოლოგები", primary: false },
] as const;

export type CategoryKey = (typeof SPECIALIST_CATEGORIES)[number]["key"];

export const CATEGORY_LABELS: Record<string, string> = Object.fromEntries(
  SPECIALIST_CATEGORIES.map((c) => [c.key, c.label]),
);

/** Suggested service tags shown per category in the profile editor. */
export const SERVICE_TAG_SUGGESTIONS: Record<string, string[]> = {
  PSYCHOLOGIST: ["ონლაინ სესია", "პირველი შეხვედრა უფასო"],
  PSYCHOTHERAPIST: ["გრძელვადიანი თერაპია", "ონლაინ სესია"],
  FITNESS: ["ონლაინ ვარჯიში", "ძალისმიერი ვარჯიში", "წონის კლება", "კარდიო", "მოქნილობა"],
  NUTRITION: ["კვების გეგმა", "წონის მართვა", "სპორტული კვება", "ჯანსაღი კვება"],
};

/**
 * Unified concern / specialty list. Patients pick these as their concerns
 * (questionnaire step 1) and psychologists list them as specialties, so the
 * compatibility engine can match on shared keys.
 */
export const SPECIALTIES = [
  { key: "anxiety", label: "შფოთვა" },
  { key: "depression", label: "დეპრესიული განწყობა" },
  { key: "panic", label: "პანიკური შეტევები" },
  { key: "relationship", label: "ურთიერთობები" },
  { key: "family", label: "ოჯახი" },
  { key: "workStress", label: "სამუშაო სტრესი" },
  { key: "selfEsteem", label: "თვითშეფასება" },
  { key: "sleep", label: "ძილის პრობლემები" },
  { key: "grief", label: "დანაკარგი / განშორება" },
  { key: "trauma", label: "ტრავმა" },
  { key: "growth", label: "პიროვნული განვითარება" },
  { key: "other", label: "სხვა" },
] as const;

export type SpecialtyKey = (typeof SPECIALTIES)[number]["key"];

/** Alias — the same list surfaced as "concerns" in the questionnaire. */
export const CONCERNS = SPECIALTIES;

export const SPECIALTY_LABELS: Record<string, string> = Object.fromEntries(
  SPECIALTIES.map((s) => [s.key, s.label]),
);

/** How much the concern affects daily life (questionnaire step 2). */
export const SEVERITIES = [
  { key: "SLIGHT", label: "ოდნავ" },
  { key: "MEDIUM", label: "საშუალოდ" },
  { key: "SIGNIFICANT", label: "მნიშვნელოვნად" },
  { key: "SEVERE", label: "ძალიან ძლიერ" },
] as const;

export const SEVERITY_LABELS: Record<string, string> = Object.fromEntries(
  SEVERITIES.map((s) => [s.key, s.label]),
);

/** What the patient wants from therapy (questionnaire step 3). */
export const THERAPY_GOALS = [
  { key: "practical", label: "პრაქტიკული რჩევები" },
  { key: "emotions", label: "ემოციების გააზრება" },
  { key: "stressReduction", label: "სტრესის შემცირება" },
  { key: "relationships", label: "ურთიერთობების გაუმჯობესება" },
  { key: "confidence", label: "თავდაჯერებულობა" },
  { key: "balance", label: "ცხოვრების ბალანსი" },
  { key: "talk", label: "უბრალოდ მინდა ვინმესთან საუბარი" },
] as const;

export const THERAPY_GOAL_LABELS: Record<string, string> = Object.fromEntries(
  THERAPY_GOALS.map((g) => [g.key, g.label]),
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

export const SESSION_MODES = [
  { key: "ONLINE", label: "ონლაინ" },
  { key: "OFFLINE", label: "ოფლაინ" },
  { key: "BOTH", label: "ორივე" },
] as const;

export const SESSION_MODE_LABELS: Record<string, string> = Object.fromEntries(
  SESSION_MODES.map((m) => [m.key, m.label]),
);

export const PREFERRED_TIMES = [
  { key: "morning", label: "დილა" },
  { key: "afternoon", label: "შუადღე" },
  { key: "evening", label: "საღამო" },
  { key: "any", label: "ნებისმიერი" },
] as const;

export const PREFERRED_TIME_LABELS: Record<string, string> = Object.fromEntries(
  PREFERRED_TIMES.map((t) => [t.key, t.label]),
);

/** Budget brackets (max GEL per session) offered in the questionnaire. */
export const BUDGET_OPTIONS = [
  { key: 60, label: "≤ 60₾" },
  { key: 90, label: "≤ 90₾" },
  { key: 120, label: "≤ 120₾" },
  { key: 1000, label: "არ აქვს მნიშვნელობა" },
] as const;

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

/** Therapy approaches for psychologist profiles + filters. */
export const APPROACHES = [
  { key: "CBT", label: "კოგნიტურ-ბიჰევიორალური (CBT)" },
  { key: "ACT", label: "მიღებისა და ვალდებულების თერაპია (ACT)" },
  { key: "psychodynamic", label: "ფსიქოდინამიკური" },
  { key: "humanistic", label: "ჰუმანისტური" },
  { key: "systemic", label: "სისტემური / ოჯახური" },
  { key: "emdr", label: "EMDR" },
  { key: "mindfulness", label: "მაინდფულნესი" },
] as const;

export const APPROACH_LABELS: Record<string, string> = Object.fromEntries(
  APPROACHES.map((a) => [a.key, a.label]),
);

/**
 * Daily mood quick-check options (home screen). `value` is a 1–5 scale used by
 * the mood chart. The four presets span the emotional range.
 */
export const MOOD_OPTIONS = [
  {
    key: "great",
    value: 5,
    emoji: "😊",
    label: "კარგად",
    subtitle: "სტაბილურად ვგრძნობ თავს",
  },
  {
    key: "calm",
    value: 4,
    emoji: "😌",
    label: "მშვიდად",
    subtitle: "მეტი ბალანსი მინდა",
  },
  {
    key: "anxious",
    value: 2,
    emoji: "😰",
    label: "ვღელავ",
    subtitle: "შფოთვა მაწუხებს",
  },
  {
    key: "low",
    value: 1,
    emoji: "😔",
    label: "რთულად ვარ",
    subtitle: "მჭირდება მხარდაჭერა",
  },
] as const;

export const MOOD_BY_VALUE: Record<number, (typeof MOOD_OPTIONS)[number]> =
  Object.fromEntries(MOOD_OPTIONS.map((m) => [m.value, m]));

/** Gentle, non-diagnostic well-being check (questionnaire step 5). */
export const WELLBEING_QUESTIONS = [
  { key: "sleep", label: "მიჭირს დაძინება ან ღამით ხშირად ვიღვიძებ" },
  { key: "tension", label: "ვგრძნობ დაძაბულობას ან მოუსვენრობას" },
  { key: "interest", label: "დავკარგე ინტერესი საქმეების მიმართ, რაც სიამოვნებას მგვრიდა" },
  { key: "energy", label: "ვგრძნობ დაღლილობას ან ენერგიის ნაკლებობას" },
  { key: "focus", label: "მიჭირს კონცენტრირება" },
  { key: "lonely", label: "ვგრძნობ, რომ მარტო ვარ ჩემს განცდებში" },
] as const;

export const WELLBEING_FREQUENCY = [
  { key: 0, label: "არასდროს" },
  { key: 1, label: "ხანდახან" },
  { key: 2, label: "ხშირად" },
  { key: 3, label: "თითქმის ყოველთვის" },
] as const;

/** Preset therapy goals patients can add (feature: therapy goals). */
export const GOAL_PRESETS = [
  { key: "sleep", label: "უკეთესი ძილი" },
  { key: "lessAnxiety", label: "ნაკლები შფოთვა" },
  { key: "confidence", label: "მეტი თავდაჯერებულობა" },
  { key: "relationships", label: "უკეთესი ურთიერთობები" },
] as const;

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

/** Selectable session lengths (minutes) for a psychologist's schedule. */
export const SESSION_LENGTHS = [30, 45, 60] as const;

/** Default session length used to generate slots. */
export const SESSION_DURATION_MINUTES = 50;
