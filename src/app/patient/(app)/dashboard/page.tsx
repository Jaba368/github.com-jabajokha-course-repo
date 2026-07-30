import { redirect } from "next/navigation";

// The dashboard was replaced by the mood-first home; keep the old URL working.
export default function PatientDashboardRedirect() {
  redirect("/patient/home");
}
