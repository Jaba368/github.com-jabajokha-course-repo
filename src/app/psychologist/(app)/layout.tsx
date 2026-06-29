import { requirePsychologist } from "@/lib/session";
import { AppHeader, type NavItem } from "@/components/app-header";

const navItems: NavItem[] = [
  { href: "/psychologist/dashboard", label: "მთავარი" },
  { href: "/psychologist/availability", label: "ხელმისაწვდომობა" },
  { href: "/psychologist/profile", label: "პროფილი" },
];

export default async function PsychologistAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, psychologist } = await requirePsychologist();

  return (
    <div className="min-h-screen bg-muted/30">
      <AppHeader
        navItems={navItems}
        homeHref="/psychologist/dashboard"
        settingsHref="/psychologist/settings"
        user={{
          name: user.name ?? "ფსიქოლოგი",
          email: user.email ?? "",
          avatarUrl: psychologist.photoUrl,
        }}
      />
      <main className="container py-8">{children}</main>
    </div>
  );
}
