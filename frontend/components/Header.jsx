import Link from 'next/link';

const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Journal' },
  { href: '/careers', label: 'Careers' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-mist/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-xl font-semibold tracking-tight text-ink">
          Northline&nbsp;Studio
        </Link>
        <nav className="hidden gap-8 text-sm font-medium text-ink/80 sm:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-ember transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/careers"
          className="hidden sm:inline-flex rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-ember transition-colors"
        >
          We're hiring
        </Link>
      </div>
    </header>
  );
}
