import Link from 'next/link';
import Image from 'next/image';

export default function PostCard({ href, title, excerpt, imageUrl, meta }) {
  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md"
    >
      {imageUrl && (
        <div className="relative h-44 w-full overflow-hidden">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}
      <div className="p-5">
        {meta && <p className="mb-1 text-xs font-medium uppercase tracking-wide text-ember">{meta}</p>}
        <h3 className="font-display text-lg font-semibold text-ink group-hover:text-ember transition-colors">
          {title}
        </h3>
        {excerpt && <p className="mt-2 line-clamp-2 text-sm text-ink/70">{excerpt}</p>}
      </div>
    </Link>
  );
}
