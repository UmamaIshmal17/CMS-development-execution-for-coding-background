import PostCard from '../../components/PostCard';
import EmptyState from '../../components/EmptyState';
import { getServices } from '../../lib/api';

export const metadata = { title: 'Services — Northline Studio' };

export default async function ServicesIndexPage() {
  const data = await getServices('?pageSize=50');
  const services = data?.items || [];

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="font-display text-3xl font-semibold text-ink">Services</h1>
      <p className="mt-2 max-w-xl text-ink/70">What we offer, from first sketch to shipped product.</p>

      {services.length === 0 ? (
        <div className="mt-8">
          <EmptyState title="No services published yet" description="Our offerings will appear here soon." />
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <PostCard key={s.id} href={`/services/${s.slug}`} title={s.title} excerpt={s.summary} imageUrl={s.coverImageUrl} />
          ))}
        </div>
      )}
    </section>
  );
}
