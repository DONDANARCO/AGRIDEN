import { StatCard } from "@/components/portal-shell";

const widgets = [
  { label: "Weather", value: "—", hint: "OpenWeather / NOAA / Meteostat" },
  {
    label: "Soil moisture",
    value: "—",
    hint: "IoT streams → farmOS Data Streams",
  },
  {
    label: "Crop recommendations",
    value: "—",
    hint: "AI hybrid models + external datasets",
  },
  { label: "Compliance", value: "—", hint: "Spray logs, PHI, audits" },
];

export default function FarmDashboardPage() {
  return (
    <div className="space-y-8">
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {widgets.map((w) => (
          <StatCard key={w.label} {...w} />
        ))}
      </section>
      <section className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 space-y-3">
        <h2 className="font-semibold">farmOS core usage</h2>
        <p className="text-sm text-[var(--muted)]">
          Assets (fields, crops, equipment), logs (activities, sprays),
          quantities, plans, taxonomy terms, and organizations sync through the
          API gateway into Drupal / farmOS with strict tenant isolation.
        </p>
      </section>
    </div>
  );
}
