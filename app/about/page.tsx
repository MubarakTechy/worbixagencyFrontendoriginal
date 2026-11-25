import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";
import { CTA } from "../components/CTA";
import { CTABand } from "../components/CTABand";
import { Rise } from "../components/Reveal";
import { booking } from "../lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Worbix Agency designs and builds websites for home service and construction businesses. Here’s why we focus on this work and how we approach it.",
  alternates: { canonical: "/about" },
};

const principles = [
  { t: "Start with the problem", d: "We begin with what isn’t working: unclear services, an outdated look, no easy way to get in touch. Design comes after we understand that." },
  { t: "Use your real work", d: "Your completed projects are your strongest proof. We build the site around them instead of around generic stock imagery." },
  { t: "Make the next step obvious", d: "A visitor who is interested should never wonder how to contact you. Every page has a clear route to the next step." },
  { t: "Say only what’s true", d: "We don’t invent statistics, reviews, or credentials, and we won’t put claims on your site that you can’t back up." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About Worbix"
        lines={["A web agency for", "people who build things."]}
        intro="Worbix Agency designs and builds websites for home service and construction businesses, so the way you appear online matches the work you do."
      />

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <h2 className="display h-md lg:col-span-5">Why we focus on home service businesses</h2>
          <div className="space-y-5 text-[1.15rem] leading-relaxed text-bone/85 lg:col-span-6 lg:col-start-7">
            <p>
              Trades and construction companies often do excellent work and still struggle to show it online. The skills that make someone a great roofer, plumber, or builder are not the skills of web design, and nobody has time to learn both.
            </p>
            <p>
              That gap is where we work. We understand that your customers are making a trust decision, often a large one, often in a hurry, and often from their phone. A focused approach lets us build for that, rather than treating you like any other business.
            </p>
          </div>
        </div>
      </section>

      <section className="on-paper section bg-paper text-paper-ink">
        <div className="wrap">
          <p className="slashlabel"> How we think </p>
          <h2 className="display h-lg mt-6 max-w-4xl">A website is not a brochure. It’s part of how you earn trust.</h2>
          <p className="lede mt-6 text-paper-ink/75">
            Most agency websites talk about the agency. Yours should talk to your customer. That belief shapes how we work.
          </p>
          <ul className="mt-14 grid gap-x-12 md:grid-cols-2">
            {principles.map((p) => (
              <li key={p.t} className="border-t border-line-paper py-8">
                <h3 className="display h-sm">{p.t}</h3>
                <p className="mt-3 max-w-md text-paper-ink/75">{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <h2 className="display h-md lg:col-span-5">What you can expect from working with us</h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="divide-y divide-line border-y border-line text-[1.1rem]">
              {[
                "Plain language, not jargon.",
                "A clear explanation of what we’ll do and why.",
                "Honest advice, including when something isn’t worth doing.",
                "Regular communication and a chance to review before launch.",
                "Support after the site is live, if you want it.",
              ].map((x) => (
                <li key={x} className="py-4 text-bone/90">{x}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTA href={booking.page}>Book a discovery call</CTA>
              <CTA href="/process" variant="ghost">See how we work</CTA>
            </div>
          </div>
        </div>
      </section>
      <Rise><CTABand line2="and what you need." /></Rise>
    </>
  );
}
