import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { ROLES } from "@/lib/constants";

/** Returns the current session user or null. */
export async function getCurrentUser() {
  const session = await auth();
  return session?.user ?? null;
}

/** Requires any authenticated user, otherwise redirects to landing. */
export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/");
  return user;
}

/** Requires a logged-in patient and returns the Patient row. */
export async function requirePatient() {
  const user = await getCurrentUser();
  if (!user) redirect("/patient/login");
  if (user.role !== ROLES.PATIENT) redirect("/psychologist/dashboard");

  const patient = await prisma.patient.findUnique({
    where: { userId: user.id },
  });
  if (!patient) redirect("/patient/login");
  return { user, patient };
}

/** Requires a logged-in psychologist and returns the Psychologist row. */
export async function requirePsychologist() {
  const user = await getCurrentUser();
  if (!user) redirect("/psychologist/login");
  if (user.role !== ROLES.PSYCHOLOGIST) redirect("/patient/dashboard");

  const psychologist = await prisma.psychologist.findUnique({
    where: { userId: user.id },
  });
  if (!psychologist) redirect("/psychologist/login");
  return { user, psychologist };
}
