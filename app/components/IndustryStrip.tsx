import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries } from "../content/industries";
import { Photo } from "./Photo";

/** Horizontal strip of tall industry panels. Scrolls with touch/trackpad; keyboard-focusable links. */
export function IndustryStrip() {
  return (
    <div className="snap-strip -mx-5 flex gap-4 overflow-x-auto px-5 pb-4 lg:-mx-10 lg:px-10" tabIndex={-1}>
      {industries.map((ind) => (
        <Link
          key={ind.slug}
          href={`/industries/${ind.slug}`}
          className="group relative flex w-[78vw] max-w-[22rem] shrink-0 flex-col overflow-hidden rounded-xl border border-line bg-deep transition-colors duration-300 hover:border-cyan/60 sm:w-[19rem]"
        >
          <Photo kind={ind.art} alt={`${ind.name} project`} className="aspect-[4/3] transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]" sizes="320px" />
          <div className="relative flex flex-1 flex-col justify-between gap-6 border-t border-line p-5">
            <div>
              <h3 className="display h-sm">{ind.name}</h3>
              <p className="mt-2 text-[0.95rem] text-mist">{ind.short}</p>
            </div>
            <span className="inline-flex items-center gap-2 font-display text-[0.95rem] text-cyan">
              How we help <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
