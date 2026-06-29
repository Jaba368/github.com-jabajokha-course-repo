import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";

export default function PsychologistRegisterPage() {
  return (
    <AuthShell
      title="ფსიქოლოგის რეგისტრაცია"
      subtitle="შექმენი ანგარიში და დაიწყე პრაქტიკა"
      footer={
        <>
          უკვე გაქვთ ანგარიში?{" "}
          <Link href="/psychologist/login" className="font-medium text-primary">
            შესვლა
          </Link>
        </>
      }
    >
      <RegisterForm role="PSYCHOLOGIST" redirectTo="/psychologist/profile" />
    </AuthShell>
  );
}
