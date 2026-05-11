import { PortalShell } from "@/components/portal-shell";

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <PortalShell
      title="Super Admin"
      subtitle="Platform management, onboarding, audits, and system health."
      badge="Agriden internal"
    >
      {children}
    </PortalShell>
  );
}
