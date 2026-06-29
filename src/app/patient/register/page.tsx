import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";

export default function PatientRegisterPage() {
  return (
    <AuthShell
      title="პაციენტის რეგისტრაცია"
      subtitle="შექმენი ანგარიში და იპოვე შენი ფსიქოლოგი"
      footer={
        <>
          უკვე გაქვთ ანგარიში?{" "}
          <Link href="/patient/login" className="font-medium text-primary">
            შესვლა
          </Link>
        </>
      }
    >
      <RegisterForm role="PATIENT" redirectTo="/patient/onboarding" />
    </AuthShell>
  );
}
