import { z } from "zod";

const required = "ეს ველი სავალდებულოა";
const email = "შეიყვანეთ სწორი ელ. ფოსტა";
const minPassword = "პაროლი უნდა იყოს მინიმუმ 6 სიმბოლო";

export const loginSchema = z.object({
  email: z.string().min(1, required).email(email),
  password: z.string().min(1, required),
});
export type LoginInput = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    name: z.string().min(2, "სახელი უნდა იყოს მინიმუმ 2 სიმბოლო"),
    email: z.string().min(1, required).email(email),
    password: z.string().min(6, minPassword),
    confirmPassword: z.string().min(1, required),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "პაროლები არ ემთხვევა",
    path: ["confirmPassword"],
  });
export type RegisterInput = z.infer<typeof registerSchema>;

// ---- Smart questionnaire (5 steps) ----
export const questionnaireSchema = z.object({
  struggles: z.array(z.string()).min(1, "აირჩიეთ მინიმუმ ერთი ვარიანტი"),
  severity: z.string().min(1, "აირჩიეთ ერთი ვარიანტი"),
  goals: z.array(z.string()).min(1, "აირჩიეთ მინიმუმ ერთი მიზანი"),
  preferredGender: z.string().min(1, required),
  preferredLanguage: z.string().min(1, required),
  sessionMode: z.string().min(1, required),
  budget: z.coerce.number().min(0).default(1000),
  preferredTime: z.string().min(1, required),
  ageGroup: z.string().min(1, required),
  attendedBefore: z.boolean(),
  wellbeing: z
    .array(z.object({ key: z.string(), value: z.number().min(0).max(3) }))
    .default([]),
});
export type QuestionnaireInput = z.infer<typeof questionnaireSchema>;

// ---- Mood ----
export const moodSchema = z.object({
  mood: z.coerce.number().min(1).max(5),
  label: z.string().optional().default(""),
  note: z.string().max(280).optional().default(""),
});
export type MoodInput = z.infer<typeof moodSchema>;

// ---- Therapy goals ----
export const goalSchema = z.object({
  title: z.string().min(2, "მიზანი უნდა იყოს მინიმუმ 2 სიმბოლო"),
  category: z.string().optional().default("custom"),
});
export type GoalInput = z.infer<typeof goalSchema>;

export const goalProgressSchema = z.object({
  goalId: z.string().min(1),
  value: z.coerce.number().min(0).max(100),
});
export type GoalProgressInput = z.infer<typeof goalProgressSchema>;

// ---- Post-session reflection ----
export const reflectionSchema = z.object({
  bookingId: z.string().min(1),
  feelingAfter: z.coerce.number().min(1).max(5),
  mostHelpful: z.string().max(500).optional().default(""),
  wantsRebook: z.boolean().optional().default(false),
  note: z.string().max(500).optional().default(""),
});
export type ReflectionInput = z.infer<typeof reflectionSchema>;

// ---- Psychologist profile ----
export const psychologistProfileSchema = z.object({
  title: z.string().optional().default(""),
  shortIntro: z.string().min(10, "მოკლე აღწერა უნდა იყოს მინიმუმ 10 სიმბოლო"),
  about: z.string().min(20, "ტექსტი უნდა იყოს მინიმუმ 20 სიმბოლო"),
  myApproach: z.string().optional().default(""),
  whoIWorkWith: z.string().optional().default(""),
  howSessions: z.string().optional().default(""),
  introVideoUrl: z.string().optional().default(""),
  education: z.string().optional().default(""),
  photoUrl: z.string().optional().default(""),
  gender: z.enum(["MALE", "FEMALE"]),
  category: z.enum(["PSYCHOLOGIST", "PSYCHOTHERAPIST", "FITNESS", "NUTRITION"]),
  specialization: z.string().optional().default(""),
  serviceTags: z.array(z.string()).default([]),
  sessionMode: z.enum(["ONLINE", "OFFLINE", "BOTH"]),
  specialties: z.array(z.string()).default([]),
  languages: z.array(z.string()).min(1, "აირჩიეთ მინიმუმ ერთი ენა"),
  approaches: z.array(z.string()).default([]),
  yearsExperience: z.coerce.number().min(0).max(60),
  sessionPrice: z.coerce.number().min(0).max(10000),
});
export type PsychologistProfileInput = z.infer<typeof psychologistProfileSchema>;

// ---- Availability grid ----
export const availabilitySchema = z.object({
  sessionLength: z.coerce.number().default(50),
  days: z
    .array(
      z.object({
        dayOfWeek: z.number().min(0).max(6),
        enabled: z.boolean(),
        startTime: z.string(),
        endTime: z.string(),
        breakStart: z.string().optional().default(""),
        breakEnd: z.string().optional().default(""),
      }),
    )
    .min(1),
});
export type AvailabilityInput = z.infer<typeof availabilitySchema>;

// ---- Booking / review ----
export const bookingSchema = z.object({
  psychologistId: z.string().min(1),
  date: z.string().min(1, "აირჩიეთ თარიღი"),
  startTime: z.string().min(1, "აირჩიეთ დრო"),
  notes: z.string().optional().default(""),
});
export type BookingInput = z.infer<typeof bookingSchema>;

export const reviewSchema = z.object({
  bookingId: z.string().min(1),
  rating: z.coerce.number().min(1).max(5),
  comment: z.string().optional().default(""),
});
export type ReviewInput = z.infer<typeof reviewSchema>;
