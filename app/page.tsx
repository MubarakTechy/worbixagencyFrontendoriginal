import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroArt } from "./components/HeroArt";
import { RevealLines, Rise } from "./components/Reveal";
import { CTA } from "./components/CTA";
import { Marquee } from "./components/Marquee";
import { FirstImpression } from "./components/FirstImpression";
import { PillarList } from "./components/PillarList";
import { IndustryStrip } from "./components/IndustryStrip";
import { WorkSection } from "./components/WorkSection";
import { CTABand } from "./components/CTABand";
import { RibbonCTA } from "./components/RibbonCTA";
import { services } from "./content/services";
import { process } from "./content/process";
import { booking } from "./lib/site";

import { heroImages } from "./content/photos";
import { HeroBackground } from "./components/HeroBackground";
import Image from "next/image";




export const metadata: Metadata = {
  title: {
    absolute:
      "Web Design for Contractors & Home Service Businesses | Worbix Agency",
  },

  description:
    "Worbix Agency designs professional websites for roofing, construction, plumbing, HVAC, solar and other home service businesses. Build trust, showcase your work and attract more enquiries.",

  alternates: {
    canonical: "/",
  },
};


const problems = [
  "Customers can’t easily find or understand your services online.",
  "The website looks outdated, or there isn’t one.",
  "Your work looks better in person than it does on screen.",
  "There’s no clear way to ask for a quote.",
  "Most of your work still depends on referrals and social media.",
  "A competitor with a more credible site gets the call instead.",
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[var(--header-h)]">
        {heroImages.length > 0 ? (
          <HeroBackground images={heroImages} />
        ) : (
          <div className="grid-bg absolute inset-0" aria-hidden />
        )}
        <div className="wrap relative grid flex-1 items-end gap-10 pb-12 pt-10 lg:grid-cols-12 md:pt-14">
          <div className="lg:col-span-8">
            <p className="slashlabel"> Websites for home service and construction businesses. </p>
            <RevealLines
              as="h1"
              immediate
              lines={["Your work speaks", "for itself. Your", "website should, too."]}
              className="display h-hero mt-6"
            />
            <div className="mt-10 max-w-2xl">
              <p className="lede text-bone/85">
                You deliver quality work. But when people find your business online, does your website give them a reason to choose you?
              </p>
             <p className="mt-4 text-mist">
                From HVAC and plumbing to roofing, solar and
                construction, we create websites that help
                residential service businesses present their
                work clearly and make it easier for customers
                to get in touch.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <CTA href="https://wa.me/2347066214165">
                  Let’s talk about your business
                </CTA>
                <CTA href="/services" variant="ghost">Explore what we do</CTA>
              </div>
            </div>
          </div>
          <div className="relative hidden self-end lg:col-span-4 lg:block">
            {heroImages.length === 0 && <HeroArt className="h-auto w-full text-cyan" />}
          </div>
        </div>
        <Marquee
          items={["Construction", "handymen",  "Inverter, Solar system ",  "Roofing", "Plumbing", "HVAC", "Drywaller or Drywall Installer ",  "Electrical", "Termite Treatment ",  "Renovation", "Landscaping", "Pest Control ", "Home improvement"]}
          className="relative"
        />
      </section>

      {/* PROBLEM */}
      <section className="section relative">
        <div className="wrap">
          <p className="slashlabel"> The problem </p>
          <RevealLines
            lines={["A customer decides", "before they call you."]}
            className="display h-lg mt-6 max-w-4xl"
          />
          <p className="lede mt-8 text-mist">
            Before anyone requests a quote, they look you up. What they see in those few seconds shapes whether you get the call. Here is the same business, seen two ways.
          </p>
          <div className="mt-14 md:mt-20">
            <FirstImpression />
          </div>

          <div className="mt-24 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
            <h3 className="display h-md lg:col-span-4">Does any of this sound familiar?</h3>
            <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
              {problems.map((p) => (
                <li key={p} className="border-b border-line py-5 text-[1.12rem] leading-snug text-bone/90">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* WHY IT MATTERS */}
      <section className="on-paper section bg-paper text-paper-ink" aria-labelledby="matters-h">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <p className="slashlabel lg:col-span-12">Why it matters</p>
          <h2 id="matters-h" className="display h-lg lg:col-span-7">
            Your website is often the first place a customer decides whether to trust you.
          </h2>
          <div className="space-y-5 text-[1.12rem] leading-relaxed text-paper-ink/80 lg:col-span-4 lg:col-start-9 lg:self-end">
            <p>
              You don’t get to stand next to your finished projects and explain them. Your website does that for you, at any hour, to people who have never met you.
            </p>
            <p>
              When it’s clear, current, and full of your real work, it earns trust before the first conversation. When it isn’t, you can lose that trust without ever knowing.
            </p>
          </div>
        </div>
      </section>

      {/* HOW WE HELP */}
      <section className="section">
        <div className="wrap">
          <p className="slashlabel">How Worbix helps </p>
          <RevealLines lines={["We fix the gap between", "your work and your website."]} className="display h-lg mt-6 max-w-5xl" />
          <div className="mt-14 md:mt-20">
            <PillarList />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section relative border-t border-line bg-deep">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="slashlabel"> What we do </p>
              <RevealLines lines={["Services built around", "your problems."]} className="display h-lg mt-6" />
            </div>
            <CTA href="/services" variant="ghost">All services</CTA>
          </div>
          <ul className="mt-14 border-t border-line">
            {services.map((s) => (
              <li key={s.slug} className="border-b border-line">
                <Link href={`/services#${s.slug}`} className="group grid items-baseline gap-2 py-7 transition-colors md:grid-cols-12 md:gap-8 md:py-9">
                  <span className="display h-sm text-bone transition-colors group-hover:text-cyan md:col-span-5">{s.name}</span>
                  <span className="text-mist md:col-span-6">{s.problem}</span>
                  <span className="hidden justify-self-end md:block">
                    <ArrowUpRight className="h-6 w-6 text-bone/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RibbonCTA />

{/* INDUSTRIES */}
<section className="section overflow-hidden">
  <div className="wrap">
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <p className="slashlabel">Industries</p>

        <RevealLines
          lines={["We know the trades", "you work in."]}
          className="display h-lg mt-6"
        />

        <p className="lede mt-6 max-w-2xl text-mist">
          We design websites for HVAC, plumbing, roofing,
          solar, electrical and other residential service
          businesses. Each website is built around the
          services you offer and the customers you want
          to reach.
        </p>
      </div>

      <CTA href="/industries" variant="ghost">
        All industries
      </CTA>
    </div>

    {/* INDUSTRY PHOTOGRAPH */}
    <div className="relative mt-14 overflow-hidden rounded-xl border border-line">
      <div className="relative aspect-[16/9] md:aspect-[2/1]">
       <div className="absolute inset-0">
           <Image
            src="/images/hero-3.jpg"
            alt="Home service professionals completing a residential improvement project"
            fill
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover"
          />
      </div>

        <div
          className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent"
          aria-hidden="true"
        />

        <div className="absolute bottom-0 left-0 max-w-2xl p-5 sm:p-8 md:p-10">
          <p className="slashlabel text-cyan">
            Different trades. One digital partner.
          </p>

          <h3 className="display mt-4 text-2xl text-bone sm:text-3xl md:text-4xl">
            Your work deserves a website built around what you do.
          </h3>
        </div>
      </div>
    </div>

    {/* INDUSTRY NAMES */}
    

<div className="relative">
  <div
    className="flex gap-5 overflow-x-auto pb-6 snap-x snap-mandatory"
    style={{ scrollbarWidth: "thin" }}
  >
    {/* Keep your existing industry cards here */}
    <IndustryStrip />
  </div>
</div>




  </div>
</section>


      {/* WORK */}
      <section className="on-paper section bg-paper text-paper-ink">
        <div className="wrap">
          <p className="slashlabel"> Presenting your work </p>
          <RevealLines lines={["Finished projects deserve", "a proper showcase."]} className="display h-lg mt-6 max-w-5xl" />
          <p className="lede mt-6 text-paper-ink/75">
            This is how we lay out a project page, so a visitor sees the quality of the job and knows what to do next.
          </p>
          <div className="mt-14">
            <WorkSection />
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="slashlabel"> Our approach </p>
              <RevealLines lines={["From first conversation", "to finished website."]} className="display h-lg mt-6" />
            </div>
            <CTA href="/process" variant="ghost">See the full process</CTA>
          </div>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-5">
            {process.map((p) => (
              <li key={p.n} className="bg-ink p-6 transition-colors hover:bg-deep md:min-h-[16rem]">
                <span className="display text-[2.6rem] text-cyan">{p.n}</span>
                <h3 className="display h-sm mt-6">{p.title}</h3>
                <p className="mt-3 text-[0.95rem] text-mist">{p.summary}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Rise>
        <CTABand />
      </Rise>
    </>
  );
}
