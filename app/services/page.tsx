import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";
import { Photo } from "../components/Photo";
import { CTA } from "../components/CTA";
import { CTABand } from "../components/CTABand";
import { Rise } from "../components/Reveal";
import { services, pillars } from "../content/services";
import { booking } from "../lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website design, redesign, landing pages, optimization, and support for home service and construction businesses. Each service starts with the problem it solves.",
  alternates: { canonical: "/services" },
};

const blocks = [
  { k: "problem", label: "The problem" },
  { k: "why", label: "Why it matters" },
  { k: "what", label: "What we do" },
  { k: "value", label: "What it means for your business" },
] as const;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        lines={["Services that start", "with your problem."]}
        intro="You don’t need a list of deliverables. You need a website that does its job. Here’s how we help, and why each part matters."
      >
        <ul className="space-y-3 border-l border-cyan/60 pl-5 text-mist">
          {pillars.map((p) => (
            <li key={p.id}>
              <span className="font-display text-lg text-bone">{p.title}</span>
            </li>
          ))}
        </ul>
      </PageHero>

      {services.map((s, i) => (
        <section
          key={s.slug}
          id={s.slug}
          className={`border-b ${i % 2 ? " border-line-paper bg-paper text-paper-ink" : "border-line"} section`}
        >
          <div className="wrap grid gap-12 lg:grid-cols-12">
            <div className={`lg:col-span-5 ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`}>
              <div className="lg:sticky lg:top-28">
                <h2 className="display h-md">{s.name}</h2>
                <Photo kind={s.art} alt={`Illustration for ${s.name}`} className={`mt-8 w-[100%] aspect-[4/3] rounded-xl border ${i % 2 ? "!bg-ink border-line-paper" : "border-line-strong"}`} />
              </div>
            </div>
            <dl className={`lg:col-span-6 ${i % 2 ? "lg:order-1" : "lg:col-start-7"}`}>
              {blocks.map((b) => (
                <div key={b.k} className={`grid gap-2 border-t py-7 first:border-t-0 first:pt-0 md:grid-cols-5 md:gap-6 ${i % 2 ? "border-line-paper" : "border-line"}`}>
                  <dt className={`slashlabel md:col-span-2`}>{b.label}</dt>
                  <dd className={`text-[1.1rem] leading-relaxed md:col-span-3 ${i % 2 ? "text-paper-ink/85" : "text-bone/90"}`}>{s[b.k]}</dd>
                </div>
              ))}
              <div className="pt-4">
                <CTA href={booking.page} variant={i % 2 ? "dark" : "primary"}>Talk to us about this</CTA>
              </div>
            </dl>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="wrap grid gap-8 lg:grid-cols-12">
          <h2 className="display h-md lg:col-span-6">Not sure which one you need?</h2>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="lede text-mist">
              Most businesses we speak to know something isn’t working but not exactly what. Tell us about yours and we’ll recommend a starting point. Every project is discussed around your goals and requirements, so the recommendation fits.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTA href={booking.page}>Book a discovery call</CTA>
              <CTA href="/contact" variant="ghost">Send a message</CTA>
            </div>
          </div>
        </div>
      </section>
      <Rise><CTABand line2="and what to improve." /></Rise>
    </>
  );
}
