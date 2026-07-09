export default function EmptyState({ title, description }) {
  return (
    <div className="rounded-2xl border border-dashed border-black/10 bg-white/50 p-12 text-center">
      <p className="font-display text-lg font-semibold text-ink">{title}</p>
      <p className="mt-1 text-sm text-ink/60">{description}</p>
    </div>
  );
}
