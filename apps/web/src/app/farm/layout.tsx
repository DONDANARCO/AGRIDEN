import { PortalShell } from "@/components/portal-shell";

export default function FarmLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <PortalShell
      title="Farm workspace"
      subtitle="Assets, logs, GIS, sensors, compliance, and operational dashboards."
      badge="Farm tenant"
    >
      {children}
    </PortalShell>
  );
}
