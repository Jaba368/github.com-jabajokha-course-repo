import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";

export default function PatientLoginPage() {
  return (
    <AuthShell
      title="პაციენტის შესვლა"
      subtitle="კეთილი იყოს თქვენი დაბრუნება"
      footer={
        <>
          არ გაქვთ ანგარიში?{" "}
          <Link href="/patient/register" className="font-medium text-primary">
            რეგისტრაცია
          </Link>
        </>
      }
    >
      <LoginForm
        role="PATIENT"
        redirectTo="/patient/dashboard"
        demoEmail="nino.patient@demo.ge"
      />
    </AuthShell>
  );
}
