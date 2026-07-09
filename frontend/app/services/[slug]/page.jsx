import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getService } from '../../../lib/api';

export async function generateMetadata({ params }) {
  const data = await getService(params.slug);
  if (!data) return {};
  return { title: `${data.item.title} — Northline Studio`, description: data.item.summary };
}

export default async function ServiceDetailPage({ params }) {
  const data = await getService(params.slug);
  if (!data) notFound();
  const service = data.item;

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">{service.title}</h1>
      {service.summary && <p className="mt-3 text-lg text-ink/70">{service.summary}</p>}
      {service.coverImageUrl && (
        <div className="relative mt-8 h-72 w-full overflow-hidden rounded-2xl sm:h-96">
          <Image src={service.coverImageUrl} alt={service.title} fill className="object-cover" />
        </div>
      )}
      <div className="prose-content mt-8" dangerouslySetInnerHTML={{ __html: service.content }} />
    </article>
  );
}
