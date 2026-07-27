import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { ROLES } from "@/lib/constants";

// Bare /patient → send authenticated patients to their dashboard, others to login.
export default async function PatientIndex() {
  const user = await getCurrentUser();
  if (user?.role === ROLES.PATIENT) redirect("/patient/dashboard");
  redirect("/patient/login");
}
