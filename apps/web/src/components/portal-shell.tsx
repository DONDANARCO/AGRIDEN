export function PortalShell({
  title,
  subtitle,
  badge,
  children,
}: {
  title: string;
  subtitle?: string;
  badge: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-[var(--border)] bg-[var(--card)] px-6 py-4 flex items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-lg font-semibold tracking-tight">{title}</h1>
            <span className="text-xs uppercase tracking-wide px-2 py-0.5 rounded bg-agriden-leaf/20 text-agriden-leaf border border-agriden-leaf/40">
              {badge}
            </span>
          </div>
          {subtitle ? (
            <p className="text-sm text-[var(--muted)] mt-1">{subtitle}</p>
          ) : null}
        </div>
      </header>
      <main className="flex-1 p-6 max-w-7xl mx-auto w-full">{children}</main>
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-4">
      <p className="text-xs uppercase tracking-wide text-[var(--muted)]">
        {label}
      </p>
      <p className="text-2xl font-semibold mt-1">{value}</p>
      {hint ? (
        <p className="text-xs text-[var(--muted)] mt-2">{hint}</p>
      ) : null}
    </div>
  );
}
