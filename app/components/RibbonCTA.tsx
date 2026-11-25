import Link from "next/link";
import { CalendarDays, Asterisk } from "lucide-react";
import { booking } from "../lib/site";

type Item = { text: string; cta?: boolean };

const navyItems: Item[] = [
  { text: "Have a project in mind?" },
  { text: "Schedule a call", cta: true },
  { text: "Need a better online presence?" },
  { text: "Schedule a call", cta: true },
];
const cyanItems: Item[] = [
  { text: "Let’s talk about your business" },
  { text: "Schedule a call", cta: true },
  { text: "Have a project in mind?" },
  { text: "Schedule a call", cta: true },
];

const tone = {
  navy: {
    bar: "bg-ink text-bone",
    text: "text-bone",
    link: "text-cyan hover:bg-cyan hover:text-ink",
    mark: "text-cyan/70",
  },
  cyan: {
    bar: "bg-cyan text-ink",
    text: "text-ink",
    link: "text-ink underline decoration-2 underline-offset-[6px] hover:bg-ink hover:text-cyan hover:no-underline",
    mark: "text-ink/60",
  },
} as const;

function Group({ items, variant, hidden }: { items: Item[]; variant: keyof typeof tone; hidden: boolean }) {
  const t = tone[variant];
  // Repeat so one group is always wider than the viewport; two groups form the seamless loop.
  const row = [...items, ...items, ...items];
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {row.map((it, i) => (
        <li key={i} className="flex items-center">
          {it.cta ? (
            <Link
              href={booking.page}
              tabIndex={hidden ? -1 : undefined}
              className={`group inline-flex items-center gap-3 rounded-full px-5 py-1 font-display transition-colors duration-300 ${t.link}`}
            >
              <CalendarDays className="h-[0.8em] w-[0.8em] transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" aria-hidden />
              {it.text}
            </Link>
          ) : (
            <span className={`px-5 ${t.text}`}>{it.text}</span>
          )}
          <Asterisk className={`mx-3 h-[0.9em] w-[0.9em] shrink-0 md:mx-5 ${t.mark}`} strokeWidth={2.5} aria-hidden />
        </li>
      ))}
    </ul>
  );
}

function Ribbon({ variant, items, reverse, className }: { variant: keyof typeof tone; items: Item[]; reverse?: boolean; className: string }) {
  return (
    <div className={`absolute left-[-10%] w-[120%] overflow-hidden shadow-[0_12px_40px_-12px_rgb(0_0_0/0.45)] ${tone[variant].bar} ${className}`}>
      <div className={`ribbon-track flex items-center py-3.5 text-[1.35rem] font-semibold tracking-tight md:py-5 md:text-[2.4rem] ${reverse ? "is-reverse" : ""}`}>
        <Group items={items} variant={variant} hidden={false} />
        <Group items={items} variant={variant} hidden />
      </div>
    </div>
  );
}

/**
 * Two crossing diagonal ribbons that scroll in opposite directions.
 * Every "Schedule a call" links to the central booking route.
 * Reusable: drop <RibbonCTA /> into any page.
 */
export function RibbonCTA() {
  return (
    <section
      aria-label="Schedule a call"
      className="on-paper ribbon-field relative h-[17rem] overflow-hidden bg-paper md:h-[29rem]"
    >
      <div className="grid-bg absolute inset-0 opacity-30 [filter:invert(1)]" aria-hidden />
      <Ribbon variant="navy" items={navyItems} className="top-1/2 -mt-[1.9rem] -rotate-[10deg] md:-mt-[3.2rem] md:-rotate-[6deg]" />
      <Ribbon variant="cyan" items={cyanItems} reverse className="top-1/2 -mt-[1.9rem] rotate-[10deg] md:-mt-[3.2rem] md:rotate-[6deg]" />
    </section>
  );
}
