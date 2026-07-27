import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { ROLES } from "@/lib/constants";

// Bare /psychologist → send authenticated psychologists to their dashboard, others to login.
export default async function PsychologistIndex() {
  const user = await getCurrentUser();
  if (user?.role === ROLES.PSYCHOLOGIST) redirect("/psychologist/dashboard");
  redirect("/psychologist/login");
}
