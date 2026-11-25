import Link from "next/link";
import { projects } from "../content/work";
import { Photo } from "./Photo";
import { CTA } from "./CTA";
import { booking } from "../lib/site";

const callouts = [
  { k: "A", t: "A clear title and the type of work", d: "Visitors know what they’re looking at in a second." },
  { k: "B", t: "Where it was and what was needed", d: "The brief, in plain words, so similar customers see themselves." },
  { k: "C", t: "The work in stages", d: "Before, during, and after, using your own photographs." },
  { k: "D", t: "A direct way to ask", d: "One obvious next step beside the finished result." },
];

/** Shows real projects when they exist; otherwise shows how a finished project is presented. */
export function WorkSection() {
  if (projects.length > 0) {
    return (
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.slug} className="group">
            <Photo kind="construction" alt={p.name} className="aspect-[4/3] rounded-xl" />
            <h3 className="display h-sm mt-4">{p.name}</h3>
            <p className="text-sm text-paper-ink/70">{p.trade}</p>
            <p className="mt-2 text-paper-ink/80">{p.summary}</p>
            {p.href && (
              <Link href={p.href} className="mt-2 inline-block underline underline-offset-4">
                View project
              </Link>
            )}
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="grid items-start gap-12 lg:grid-cols-12">
      {/* Annotated project page */}
      <div className="lg:col-span-7">
        <div className="relative overflow-hidden rounded-xl border border-line-paper bg-bone p-5 md:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-line-paper pb-4">
            <div className="relative">
              <span className="absolute -left-1 -top-4 grid h-5 w-5 place-items-center rounded-full bg-cyan-deep font-display text-[0.7rem] text-bone">A</span>
              <div className="h-6 w-48 rounded-sm bg-paper-ink md:w-64" />
              <div className="mt-2 h-3 w-28 rounded-sm bg-paper-ink/25" />
            </div>
            <div className="relative">
              <span className="absolute -left-4 -top-3 grid h-5 w-5 place-items-center rounded-full bg-cyan-deep font-display text-[0.7rem] text-bone">D</span>
              <div className="h-9 w-28 rounded-full bg-cyan" />
            </div>
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-5">
            <div className="relative md:col-span-2">
              <span className="absolute -left-1 -top-3 z-10 grid h-5 w-5 place-items-center rounded-full bg-cyan-deep font-display text-[0.7rem] text-bone">B</span>
              <div className="space-y-2 pt-2">
                <div className="h-3 w-full rounded-sm bg-paper-ink/20" />
                <div className="h-3 w-11/12 rounded-sm bg-paper-ink/20" />
                <div className="h-3 w-4/5 rounded-sm bg-paper-ink/20" />
                <div className="h-3 w-3/5 rounded-sm bg-paper-ink/20" />
              </div>
            </div>
            <div className="relative grid grid-cols-3 gap-2 md:col-span-3">
              <span className="absolute -left-1 -top-3 z-10 grid h-5 w-5 place-items-center rounded-full bg-cyan-deep font-display text-[0.7rem] text-bone">C</span>
              <Photo kind="roofing" alt="Illustrated project stage: before" className="col-span-3 aspect-[16/9] rounded-md !bg-ink" />
              <Photo kind="renovation" alt="Illustrated project stage: during" className="aspect-square rounded-md !bg-ink" sizes="160px" />
              <Photo kind="home-improvement" alt="Illustrated project stage: after" className="aspect-square rounded-md !bg-ink" sizes="160px" />
              <Photo kind="construction" alt="Illustrated project stage: finished" className="aspect-square rounded-md !bg-ink" sizes="160px" />
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="lg:col-span-5">
        <ol className="divide-y divide-line-paper border-y border-line-paper">
          {callouts.map((c) => (
            <li key={c.k} className="flex gap-4 py-5">
              <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-cyan-deep font-display text-xs text-bone">{c.k}</span>
              <div>
                <h3 className="font-display text-xl font-medium tracking-tight">{c.t}</h3>
                <p className="mt-1 text-paper-ink/70">{c.d}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-paper-ink/70">
          Your best work does the selling. We design every project page so it can.
        </p>
        <div className="mt-6">
          <CTA href={booking.page} variant="dark">
            Talk about your projects
          </CTA>
        </div>
      </div>
    </div>
  );
}
