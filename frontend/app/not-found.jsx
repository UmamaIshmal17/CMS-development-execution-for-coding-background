import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-6 py-32 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-ember">404</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-ink">We couldn't find that page</h1>
      <p className="mt-3 text-ink/60">It may have been moved, unpublished, or never existed.</p>
      <Link href="/" className="mt-8 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-ember">
        Back to home
      </Link>
    </div>
  );
}
