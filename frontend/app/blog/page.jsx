import PostCard from '../../components/PostCard';
import EmptyState from '../../components/EmptyState';
import { getBlogPosts } from '../../lib/api';

export const metadata = { title: 'Journal — Northline Studio' };

export default async function BlogIndexPage() {
  const data = await getBlogPosts('?pageSize=50');
  const posts = data?.items || [];

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="font-display text-3xl font-semibold text-ink">Journal</h1>
      <p className="mt-2 max-w-xl text-ink/70">Notes on our work, our craft, and the industry.</p>

      {posts.length === 0 ? (
        <div className="mt-8">
          <EmptyState title="No posts yet" description="Check back soon — new writing is on the way." />
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <PostCard
              key={p.id}
              href={`/blog/${p.slug}`}
              title={p.title}
              excerpt={p.excerpt}
              imageUrl={p.coverImageUrl}
              meta={new Date(p.publishedAt || p.createdAt).toLocaleDateString()}
            />
          ))}
        </div>
      )}
    </section>
  );
}
