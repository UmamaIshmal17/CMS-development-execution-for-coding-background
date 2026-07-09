import { notFound } from 'next/navigation';
import { getCareer } from '../../../lib/api';

export async function generateMetadata({ params }) {
  const data = await getCareer(params.slug);
  if (!data) return {};
  return { title: `${data.item.title} — Northline Studio` };
}

export default async function CareerDetailPage({ params }) {
  const data = await getCareer(params.slug);
  if (!data) notFound();
  const role = data.item;

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-sm font-medium uppercase tracking-wide text-ember">
        {[role.department, role.location, role.employmentType].filter(Boolean).join(' · ')}
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">{role.title}</h1>
      {role.closingDate && (
        <p className="mt-2 text-sm text-ink/60">
          Applications close {new Date(role.closingDate).toLocaleDateString()}
        </p>
      )}

      <div className="prose-content mt-8" dangerouslySetInnerHTML={{ __html: role.description }} />

      {role.requirements && (
        <>
          <h2 className="mt-10 font-display text-xl font-semibold text-ink">What we're looking for</h2>
          <div className="prose-content mt-4" dangerouslySetInnerHTML={{ __html: role.requirements }} />
        </>
      )}

      <a
        href={`mailto:careers@northlinestudio.com?subject=Application: ${encodeURIComponent(role.title)}`}
        className="mt-10 inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ember"
      >
        Apply for this role
      </a>
    </article>
  );
}
