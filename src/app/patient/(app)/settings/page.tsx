import { requirePatient } from "@/lib/session";
import { PatientSettingsForm } from "@/components/patient/patient-settings-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function PatientSettingsPage() {
  const { user, patient } = await requirePatient();

  return (
    <div className="animate-fade-in mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          პარამეტრები
        </h1>
        <p className="mt-1 text-muted-foreground">მართეთ თქვენი პროფილი</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>პროფილის მონაცემები</CardTitle>
          <CardDescription>
            ეს ინფორმაცია კონფიდენციალურია და ჩანს მხოლოდ თქვენთვის.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <PatientSettingsForm
            email={user.email ?? ""}
            defaultValues={{
              name: user.name ?? "",
              phone: patient.phone ?? "",
              avatarUrl: patient.avatarUrl ?? "",
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
