import Link from 'next/link';
import PostCard from '../components/PostCard';
import { getBlogPosts, getServices, getCareers } from '../lib/api';

export default async function HomePage() {
  const [postsData, servicesData, careersData] = await Promise.all([
    getBlogPosts('?pageSize=3'),
    getServices('?pageSize=3'),
    getCareers('?pageSize=3'),
  ]);

  const posts = postsData?.items || [];
  const services = servicesData?.items || [];
  const careers = careersData?.items || [];

  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16">
        <p className="text-sm font-semibold uppercase tracking-widest text-ember">Northline Studio</p>
        <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
          We build brands, products, and teams that hold up under pressure.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-ink/70">
          A small studio working across strategy, design, and engineering — read about our work,
          explore what we offer, and see who we're looking for.
        </p>
      </section>

      {services.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-12">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="font-display text-2xl font-semibold text-ink">What we do</h2>
            <Link href="/services" className="text-sm font-medium text-ember hover:underline">View all services</Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {services.map((s) => (
              <PostCard key={s.id} href={`/services/${s.slug}`} title={s.title} excerpt={s.summary} imageUrl={s.coverImageUrl} />
            ))}
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-12">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="font-display text-2xl font-semibold text-ink">From the journal</h2>
            <Link href="/blog" className="text-sm font-medium text-ember hover:underline">View all posts</Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {posts.map((p) => (
              <PostCard key={p.id} href={`/blog/${p.slug}`} title={p.title} excerpt={p.excerpt} imageUrl={p.coverImageUrl} />
            ))}
          </div>
        </section>
      )}

      {careers.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-12">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="font-display text-2xl font-semibold text-ink">Open roles</h2>
            <Link href="/careers" className="text-sm font-medium text-ember hover:underline">View all roles</Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {careers.map((c) => (
              <PostCard
                key={c.id}
                href={`/careers/${c.slug}`}
                title={c.title}
                excerpt={[c.department, c.location].filter(Boolean).join(' · ')}
                meta={c.employmentType}
              />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
