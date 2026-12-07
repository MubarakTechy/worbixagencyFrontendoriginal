import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { Photo } from "../components/Photo";
import { CTABand } from "../components/CTABand";
import { Rise } from "../components/Reveal";
import { industries } from "../content/industries";


export const metadata: Metadata = {
  title: "Industries We Serve | Website Design for Contractors",

  description:
    "Explore professional website design for roofing, construction, plumbing, HVAC, electrical, solar, landscaping and other home service businesses. Worbix creates websites tailored to each trade.",

  alternates: {
    canonical: "/industries",
  },

  openGraph: {
    title: "Industries We Serve | Worbix Agency",
    description:
      "Discover website design solutions for contractors, construction companies and home service businesses across multiple industries.",
    url: "/industries",
    type: "website",
  },
};


export default function IndustriesPage() {
  return (
    <>
      <PageHero
        label="Industries"
        lines={["Every trade has", "its own customer."]}
        intro="A homeowner with a burst pipe and a family planning an extension are looking for very different things. We build each website around how that trade’s customers actually decide."
      />
      <div>
        {industries.map((ind, i) => (
          <section key={ind.slug} className={`section border-b ${i % 2 ? "on-paper border-line-paper bg-paper text-paper-ink" : "border-line"}`}>
            <div className="wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <div className={`lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
                <Link href={`/industries/${ind.slug}`} aria-label={`${ind.name}: how we help`} className="group block overflow-hidden rounded-xl">
                  <Photo
                    kind={ind.art}
                    alt={`${ind.name} project`}
                    className={`aspect-[4/3] border transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03] ${i % 2 ? "!bg-ink border-line-paper" : "border-line-strong"}`}
                  />
                </Link>
              </div>
              <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1" : "lg:col-start-8"}`}>
                <h2 className="display h-md">{ind.name}</h2>
                <p className={`mt-4 text-[1.1rem] ${i % 2 ? "text-paper-ink/75" : "text-mist"}`}>{ind.headline}</p>
                <p className={`mt-3 ${i % 2 ? "text-paper-ink/70" : "text-bone/70"}`}>{ind.problem}</p>
                <Link
                  href={`/industries/${ind.slug}`}
                  className={`group mt-7 inline-flex items-center gap-2 font-display text-lg underline-offset-4 hover:underline ${i % 2 ? "text-cyan-deep" : "text-cyan"}`}
                >
                  How we help {ind.name.toLowerCase().split(" ")[0]} businesses
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </div>
            </div>
          </section>
        ))}
      </div>
      <Rise><CTABand line2="whatever your trade." /></Rise>
    </>
  );
}
