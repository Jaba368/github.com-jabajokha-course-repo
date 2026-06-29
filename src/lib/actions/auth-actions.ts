"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validations";
import { ROLES } from "@/lib/constants";

type ActionResult = { ok: true } | { ok: false; error: string };

async function registerUser(
  values: unknown,
  role: (typeof ROLES)[keyof typeof ROLES],
): Promise<ActionResult> {
  const parsed = registerSchema.safeParse(values);
  if (!parsed.success) {
    return { ok: false, error: "შეავსეთ ველები სწორად" };
  }

  const { name, email, password } = parsed.data;
  const normalizedEmail = email.toLowerCase().trim();

  const existing = await prisma.user.findUnique({
    where: { email: normalizedEmail },
  });
  if (existing) {
    return { ok: false, error: "ეს ელ. ფოსტა უკვე რეგისტრირებულია" };
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.user.create({
    data: {
      name,
      email: normalizedEmail,
      passwordHash,
      role,
      ...(role === ROLES.PATIENT
        ? { patient: { create: {} } }
        : {
            psychologist: {
              create: {
                shortIntro: "",
                about: "",
                gender: "FEMALE",
              },
            },
          }),
    },
  });

  return { ok: true };
}

export async function registerPatient(values: unknown) {
  return registerUser(values, ROLES.PATIENT);
}

export async function registerPsychologist(values: unknown) {
  return registerUser(values, ROLES.PSYCHOLOGIST);
}
