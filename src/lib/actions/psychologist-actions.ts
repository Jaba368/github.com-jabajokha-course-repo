"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requirePsychologist } from "@/lib/session";
import {
  availabilitySchema,
  psychologistProfileSchema,
} from "@/lib/validations";
import { serializeStringArray } from "@/lib/serializers";
import { BOOKING_STATUS } from "@/lib/constants";

export async function updatePsychologistProfile(values: unknown) {
  const { psychologist } = await requirePsychologist();
  const parsed = psychologistProfileSchema.safeParse(values);
  if (!parsed.success) {
    return { ok: false as const, error: "შეავსეთ პროფილი სწორად" };
  }

  const d = parsed.data;
  await prisma.psychologist.update({
    where: { id: psychologist.id },
    data: {
      title: d.title || null,
      shortIntro: d.shortIntro,
      about: d.about,
      myApproach: d.myApproach || null,
      whoIWorkWith: d.whoIWorkWith || null,
      howSessions: d.howSessions || null,
      introVideoUrl: d.introVideoUrl || null,
      education: d.education || null,
      photoUrl: d.photoUrl || null,
      gender: d.gender,
      category: d.category,
      specialization: d.specialization || null,
      serviceTags: serializeStringArray(d.serviceTags),
      sessionMode: d.sessionMode,
      onlineOnly: d.sessionMode === "ONLINE",
      specialties: serializeStringArray(d.specialties),
      languages: serializeStringArray(d.languages),
      approaches: serializeStringArray(d.approaches),
      yearsExperience: d.yearsExperience,
      sessionPrice: d.sessionPrice,
      isProfileComplete: true,
    },
  });

  revalidatePath("/psychologist/dashboard");
  revalidatePath("/psychologist/profile");
  return { ok: true as const };
}

export async function updateAvailability(values: unknown) {
  const { psychologist } = await requirePsychologist();
  const parsed = availabilitySchema.safeParse(values);
  if (!parsed.success) {
    return { ok: false as const, error: "ხელმისაწვდომობის შენახვა ვერ მოხერხდა" };
  }

  const enabledDays = parsed.data.days.filter((d) => d.enabled);

  await prisma.$transaction([
    prisma.psychologist.update({
      where: { id: psychologist.id },
      data: { sessionLength: parsed.data.sessionLength },
    }),
    prisma.availability.deleteMany({ where: { psychologistId: psychologist.id } }),
    ...enabledDays.map((d) =>
      prisma.availability.create({
        data: {
          psychologistId: psychologist.id,
          dayOfWeek: d.dayOfWeek,
          startTime: d.startTime,
          endTime: d.endTime,
          breakStart: d.breakStart || null,
          breakEnd: d.breakEnd || null,
        },
      }),
    ),
  ]);

  revalidatePath("/psychologist/availability");
  revalidatePath("/psychologist/dashboard");
  return { ok: true as const };
}

export async function updatePsychologistAccount(values: unknown) {
  const { user } = await requirePsychologist();
  const parsed = z
    .object({ name: z.string().min(2, "სახელი უნდა იყოს მინიმუმ 2 სიმბოლო") })
    .safeParse(values);
  if (!parsed.success) {
    return { ok: false as const, error: "სახელი არასწორია" };
  }
  await prisma.user.update({
    where: { id: user.id },
    data: { name: parsed.data.name },
  });
  revalidatePath("/psychologist/settings");
  revalidatePath("/psychologist/dashboard");
  return { ok: true as const };
}

export async function setBookingStatus(bookingId: string, status: string) {
  const { psychologist } = await requirePsychologist();
  const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
  if (!booking || booking.psychologistId !== psychologist.id) {
    return { ok: false as const, error: "ჯავშანი ვერ მოიძებნა" };
  }
  const allowed = [
    BOOKING_STATUS.CONFIRMED,
    BOOKING_STATUS.CANCELLED,
    BOOKING_STATUS.COMPLETED,
  ];
  if (!allowed.includes(status as (typeof allowed)[number])) {
    return { ok: false as const, error: "სტატუსი არასწორია" };
  }

  await prisma.booking.update({ where: { id: bookingId }, data: { status } });
  revalidatePath("/psychologist/dashboard");
  revalidatePath("/patient/appointments");
  return { ok: true as const };
}
