import Link from 'next/link';
import EmptyState from '../../components/EmptyState';
import { getCareers } from '../../lib/api';

export const metadata = { title: 'Careers — Northline Studio' };

export default async function CareersIndexPage() {
  const data = await getCareers('?pageSize=50');
  const roles = data?.items || [];

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="font-display text-3xl font-semibold text-ink">Careers</h1>
      <p className="mt-2 max-w-xl text-ink/70">Open roles across the studio. We'd love to hear from you.</p>

      {roles.length === 0 ? (
        <div className="mt-8">
          <EmptyState title="No open roles right now" description="Check back soon, or send us your portfolio anytime." />
        </div>
      ) : (
        <div className="mt-10 divide-y divide-black/5 rounded-2xl bg-white ring-1 ring-black/5">
          {roles.map((role) => (
            <Link
              key={role.id}
              href={`/careers/${role.slug}`}
              className="flex flex-col justify-between gap-2 p-6 transition-colors hover:bg-mist sm:flex-row sm:items-center"
            >
              <div>
                <h2 className="font-display text-lg font-semibold text-ink">{role.title}</h2>
                <p className="mt-1 text-sm text-ink/60">
                  {[role.department, role.location].filter(Boolean).join(' · ')}
                </p>
              </div>
              <span className="inline-flex w-fit items-center rounded-full bg-mist px-3 py-1 text-xs font-semibold text-ink ring-1 ring-black/5">
                {role.employmentType || 'Full-time'}
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
