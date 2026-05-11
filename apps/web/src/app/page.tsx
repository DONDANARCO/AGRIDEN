import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="max-w-lg w-full text-center space-y-8">
        <div>
          <p className="text-sm text-agriden-wheat font-medium tracking-wide uppercase">
            Agricultural intelligence
          </p>
          <h1 className="text-4xl font-bold mt-2 tracking-tight">Agriden</h1>
          <p className="text-[var(--muted)] mt-3 text-balance">
            Centralized farm operations on farmOS and Drupal — internal
            onboarding, tenant isolation, GIS, sensors, and AI recommendations.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/admin"
            className="rounded-lg bg-agriden-sky px-5 py-3 text-sm font-medium text-white hover:opacity-90 transition-opacity text-center"
          >
            Super Admin portal
          </Link>
          <Link
            href="/farm"
            className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-5 py-3 text-sm font-medium hover:border-agriden-leaf/50 transition-colors text-center"
          >
            Farm workspace
          </Link>
        </div>
        <p className="text-xs text-[var(--muted)]">
          No public self-registration — access is provisioned by Agriden.
        </p>
      </div>
    </div>
  );
}
