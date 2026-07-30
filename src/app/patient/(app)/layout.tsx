import { requirePatient } from "@/lib/session";
import { PatientShell } from "@/components/patient/patient-shell";

export default async function PatientAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, patient } = await requirePatient();

  return (
    <PatientShell
      user={{
        name: user.name ?? "პაციენტი",
        email: user.email ?? "",
        avatarUrl: patient.avatarUrl,
      }}
    >
      {children}
    </PatientShell>
  );
}
