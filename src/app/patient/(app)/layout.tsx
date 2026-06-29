import { requirePatient } from "@/lib/session";
import { AppHeader, type NavItem } from "@/components/app-header";

const navItems: NavItem[] = [
  { href: "/patient/dashboard", label: "მთავარი" },
  { href: "/patient/psychologists", label: "ფსიქოლოგები" },
  { href: "/patient/onboarding", label: "კითხვარი" },
];

export default async function PatientAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, patient } = await requirePatient();

  return (
    <div className="min-h-screen bg-muted/30">
      <AppHeader
        navItems={navItems}
        homeHref="/patient/dashboard"
        settingsHref="/patient/settings"
        user={{
          name: user.name ?? "პაციენტი",
          email: user.email ?? "",
          avatarUrl: patient.avatarUrl,
        }}
      />
      <main className="container py-8">{children}</main>
    </div>
  );
}
