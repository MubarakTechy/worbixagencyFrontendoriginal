export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={`marquee overflow-hidden border-y border-line ${className}`} aria-hidden="true">
      <div className="marquee-track flex items-center">
        {row.map((t, i) => (
          <span key={i} className="flex items-center whitespace-nowrap font-display text-lg font-medium tracking-tight text-bone/80 md:text-xl">
            <span className="px-6 py-4 md:px-9">{t}</span>
            <span className="text-cyan/70">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
