import { StatCard } from "@/components/portal-shell";

const widgets = [
  { label: "Active farms", value: "—", hint: "Wire to Tenant Service" },
  {
    label: "API health",
    value: "OK",
    hint: "REST / GraphQL / webhooks gateway",
  },
  { label: "Sensor ingestion", value: "—", hint: "TimescaleDB + streams" },
  { label: "AI service", value: "—", hint: "Python ML workers" },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {widgets.map((w) => (
          <StatCard key={w.label} {...w} />
        ))}
      </section>
      <section className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 space-y-3">
        <h2 className="font-semibold">Farm lifecycle</h2>
        <p className="text-sm text-[var(--muted)]">
          Create farm tenants, set storage quotas, suspend or archive farms,
          and monitor login and device telemetry (MFA, JWT, SSO per security
          requirements).
        </p>
      </section>
    </div>
  );
}
