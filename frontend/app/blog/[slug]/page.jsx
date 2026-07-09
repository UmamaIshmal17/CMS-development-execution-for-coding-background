import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getBlogPost } from '../../../lib/api';

export async function generateMetadata({ params }) {
  const data = await getBlogPost(params.slug);
  if (!data) return {};
  return { title: `${data.item.title} — Northline Studio`, description: data.item.excerpt };
}

export default async function BlogPostPage({ params }) {
  const data = await getBlogPost(params.slug);
  if (!data) notFound();
  const post = data.item;

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-sm font-medium uppercase tracking-wide text-ember">
        {new Date(post.publishedAt || post.createdAt).toLocaleDateString()} · {post.author?.name}
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">{post.title}</h1>
      {post.tags?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-ink/70 ring-1 ring-black/5">
              {tag}
            </span>
          ))}
        </div>
      )}
      {post.coverImageUrl && (
        <div className="relative mt-8 h-72 w-full overflow-hidden rounded-2xl sm:h-96">
          <Image src={post.coverImageUrl} alt={post.title} fill className="object-cover" />
        </div>
      )}
      <div className="prose-content mt-8" dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  );
}
