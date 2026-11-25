import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";
import { CTABand } from "../components/CTABand";
import { Rise } from "../components/Reveal";
import { process } from "../content/process";

export const metadata: Metadata = {
  title: "Our process",
  description:
    "How a project with Worbix works, from the first conversation to a launched website: discovery, planning, design and development, review, and support.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        label="Our process"
        lines={["What happens after", "you get in touch."]}
        intro="No mystery, no jargon. Five stages, each with a clear purpose, and a clear idea of what we need from you."
      />
      <section className="section">
        <div className="wrap">
          <ol>
            {process.map((p) => (
              <li key={p.n} className="grid gap-8 border-t border-line py-12 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:py-16">
                <div className="lg:col-span-5">
                  <div className="lg:sticky lg:top-28">
                    <span className="display text-[clamp(4rem,9vw,8rem)] text-transparent [-webkit-text-stroke:1.5px_var(--cyan)]" aria-hidden>
                      {p.n}
                    </span>
                    <h2 className="display h-md mt-2">{p.title}</h2>
                  </div>
                </div>
                <div className="lg:col-span-6 lg:col-start-7">
                  <p className="lede text-bone/90">{p.summary}</p>
                  <h3 className="slashlabel mt-10">What happens </h3>
                  <ul className="mt-4 space-y-3">
                    {p.happens.map((h) => (
                      <li key={h} className="border-b border-line pb-3 text-bone/85">{h}</li>
                    ))}
                  </ul>
                  <h3 className="slashlabel mt-10">What we need from you </h3>
                  <p className="mt-3 text-mist">{p.need}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Rise><CTABand line2="and take the first step." /></Rise>
    </>
  );
}
