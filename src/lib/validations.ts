import { z } from "zod";

/** Shared Georgian validation messages. */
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

export const questionnaireSchema = z.object({
  struggles: z
    .array(z.string())
    .min(1, "აირჩიეთ მინიმუმ ერთი ვარიანტი"),
  frequency: z.string().min(1, "აირჩიეთ სიხშირე"),
  preferredGender: z.string().min(1, required),
  preferredLanguage: z.string().min(1, required),
  ageGroup: z.string().min(1, required),
  attendedBefore: z.boolean(),
});
export type QuestionnaireInput = z.infer<typeof questionnaireSchema>;

export const psychologistProfileSchema = z.object({
  title: z.string().optional().default(""),
  shortIntro: z.string().min(10, "მოკლე აღწერა უნდა იყოს მინიმუმ 10 სიმბოლო"),
  about: z.string().min(20, "ტექსტი უნდა იყოს მინიმუმ 20 სიმბოლო"),
  education: z.string().optional().default(""),
  photoUrl: z.string().optional().default(""),
  gender: z.enum(["MALE", "FEMALE"]),
  specialties: z.array(z.string()).min(1, "აირჩიეთ მინიმუმ ერთი სპეციალიზაცია"),
  languages: z.array(z.string()).min(1, "აირჩიეთ მინიმუმ ერთი ენა"),
  yearsExperience: z.coerce.number().min(0).max(60),
  sessionPrice: z.coerce.number().min(0).max(10000),
});
export type PsychologistProfileInput = z.infer<typeof psychologistProfileSchema>;

export const availabilitySchema = z.object({
  days: z
    .array(
      z.object({
        dayOfWeek: z.number().min(0).max(6),
        enabled: z.boolean(),
        startTime: z.string(),
        endTime: z.string(),
      }),
    )
    .min(1),
});
export type AvailabilityInput = z.infer<typeof availabilitySchema>;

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
