import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";

export default function PsychologistLoginPage() {
  return (
    <AuthShell
      title="ფსიქოლოგის შესვლა"
      subtitle="შედი შენს სამუშაო სივრცეში"
      footer={
        <>
          არ გაქვთ ანგარიში?{" "}
          <Link
            href="/psychologist/register"
            className="font-medium text-primary"
          >
            რეგისტრაცია
          </Link>
        </>
      }
    >
      <LoginForm
        role="PSYCHOLOGIST"
        redirectTo="/psychologist/dashboard"
        demoEmail="doctor@demo.com"
      />
    </AuthShell>
  );
}
