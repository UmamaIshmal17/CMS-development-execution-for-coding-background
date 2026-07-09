export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-lg font-semibold text-ink">Northline Studio</p>
        <p className="text-sm text-ink/60">
          © {new Date().getFullYear()} Northline Studio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
