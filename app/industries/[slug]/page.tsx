
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowUpRight } from "lucide-react";

import { industries, industryBySlug } from "../../content/industries";
import { PageHero } from "../../components/PageHero";
import { Photo } from "../../components/Photo";
import { CTA } from "../../components/CTA";
import { CTABand } from "../../components/CTABand";
import { Rise } from "../../components/Reveal";
import { booking } from "../../lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return industries.map((industry) => ({
    slug: industry.slug,
  }));
}

// SEO metadata
export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const ind = industryBySlug(slug);

  if (!ind) return {};

  const title =
    ind.seoTitle || `${ind.name} Website Design | Worbix Agency`;

  const description = ind.seoDescription || ind.meta;

  return {
    title,
    description,
    alternates: {
      canonical: `/industries/${ind.slug}`,
    },
    openGraph: {
      type: "website",
      siteName: "Worbix Agency",
      title,
      description,
      url: `/industries/${ind.slug}`,
      images: [
        {
          url: "/brand/worbix-logo.png",
          width: 1408,
          height: 768,
          alt: "Worbix Agency",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

// Roofing website features
const roofingFeatures = [
  {
    title: "Showcase your completed roofing projects",
    description:
      "Give homeowners a closer look at your completed roof installations, replacements and repair work through a well-organised project gallery.",
  },
  {
    title: "Explain your roofing services",
    description:
      "Make it easy for potential customers to understand whether you handle roof repairs, replacements, inspections, new installations or other roofing work.",
  },
  {
    title: "Make estimate requests simple",
    description:
      "Provide clear contact options and straightforward enquiry forms so homeowners can ask questions and request a roofing estimate.",
  },
  {
    title: "Build confidence before the first call",
    description:
      "Present genuine customer reviews, relevant qualifications, warranties and business information to help visitors understand why they should contact you.",
  },
  {
    title: "Create a better mobile experience",
    description:
      "Ensure homeowners can browse your projects, understand your services and contact your business easily from their phones.",
  },
  {
    title: "Build a stronger online presence",
    description:
      "Create a clear website structure that helps search engines understand your roofing services and gives your business a professional home online.",
  },
];

// Roofing services
const roofingServices = [
  "Roof installation",
  "Roof replacement",
  "Roof repairs",
  "Roof inspections",
  "Shingle roofing",
  "Metal roofing",
  "Flat roofing",
  "Gutter installation",
];

// Roofing FAQs
const roofingFaqs = [
  {
    question: "Why does a roofing company need a professional website?",
    answer:
      "A professional website gives homeowners a place to learn about your roofing services, view completed projects, read customer reviews and contact your business. It also helps establish a professional online presence when potential customers research roofing contractors.",
  },
  {
    question: "What should a roofing contractor website include?",
    answer:
      "A useful roofing website should include clear service descriptions, project photographs, customer reviews, contact information, estimate request options and a mobile-friendly design. It should also explain the areas your business serves.",
  },
  {
    question: "Can my roofing website showcase previous projects?",
    answer:
      "Yes. We can create a project gallery where you can showcase completed roofing installations, replacements and repairs. Real photographs help visitors understand the quality and type of work your company provides.",
  },
  {
    question: "Will my roofing website work on mobile phones?",
    answer:
      "Yes. We build responsive websites that adapt to mobile phones, tablets and desktop screens, making it easier for homeowners to browse your services and contact your business.",
  },
  {
    question: "Can my roofing website help me get found on Google?",
    answer:
      "Your website can be structured with relevant page titles, headings, descriptive content and technical SEO foundations. This helps search engines understand your services. Search visibility also depends on competition, location, website quality and other SEO factors, so rankings cannot be guaranteed.",
  },
  {
    question: "Can you redesign my existing roofing company website?",
    answer:
      "Yes. If your existing website looks outdated, is difficult to use or no longer represents the quality of your work, we can help improve its design, structure, mobile experience and content.",
  },
];

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;

  const ind = industryBySlug(slug);

  if (!ind) notFound();

  const others = industries.filter(
    (industry) => industry.slug !== ind.slug
  );

  const isRoofing = ind.slug === "roofing";

  return (
    <>
      {/* HERO */}
      <PageHero
        size="lg"
        label={ind.name}
        lines={[ind.seoHeading || ind.headline]}
        intro={
          isRoofing
            ? "Professional website design for residential roofing contractors who want to showcase their work, build customer confidence and make it easier for homeowners to request estimates."
            : ind.problem
        }
      />

      {/* EXISTING INDUSTRY CONTENT */}
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="slashlabel">
              What your customers are asking
            </p>

            <ul className="mt-6 divide-y divide-line border-y border-line">
              {ind.visitorThinks.map((question) => (
                <li
                  key={question}
                  className="display py-5 text-[clamp(1.3rem,2.2vw,1.8rem)] leading-tight tracking-tight"
                >
                  “{question}”
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="slashlabel">
              What we build for {ind.name.toLowerCase()} businesses
            </p>

            <ul className="mt-6 space-y-4">
              {ind.weBuild.map((item) => (
                <li
                  key={item}
                  className="flex gap-4 border-b border-line pb-4 text-[1.1rem] text-bone/90"
                >
                  <Check
                    className="mt-1.5 h-5 w-5 shrink-0 text-cyan"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <CTA href={booking.page}>
                Talk about your business
              </CTA>

              <CTA href="/services" variant="ghost">
                See our services
              </CTA>
            </div>
          </div>
        </div>
      </section>

      {/* ROOFING-SPECIFIC SEO CONTENT */}
      {isRoofing && (
        <>
          {/* INTRODUCTION */}
          <section className="border-y border-line bg-deep">
            <div className="wrap grid gap-10 py-20 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="slashlabel">
                  Roofing website design
                </p>

                <h2 className="display h-md mt-5">
                  Your roofing work deserves a website that shows its quality.
                </h2>
              </div>

              <div className="lg:col-span-6 lg:col-start-7">
                <p className="lede text-mist">
                  Homeowners often research roofing contractors
                  before deciding who to contact. They want to
                  understand the services available, see examples
                  of completed work and feel confident about the
                  company they choose.
                </p>

                <p className="mt-5 leading-8 text-mist/80">
                  A well-designed roofing website brings these
                  details together in one place. It gives your
                  business a professional online presence and
                  helps potential customers take the next step
                  when they need roofing work.
                </p>
              </div>
            </div>
          </section>

          {/* WEBSITE FEATURES */}
          <section className="section">
            <div className="wrap">
              <div className="max-w-2xl">
                <p className="slashlabel">
                  What your website needs
                </p>

                <h2 className="display h-md mt-5">
                  More than just a good-looking roofing website.
                </h2>

                <p className="lede mt-5 text-mist">
                  Your website should help homeowners understand
                  your business, see the quality of your work
                  and know exactly how to get in touch.
                </p>
              </div>

              <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {roofingFeatures.map((feature, index) => (
                  <article
                    key={feature.title}
                    className="border-t border-line pt-6"
                  >
                    <span className="font-display text-sm text-cyan">
                      0{index + 1}
                    </span>

                    <h3 className="display mt-5 text-2xl tracking-tight">
                      {feature.title}
                    </h3>

                    <p className="mt-4 leading-7 text-mist/80">
                      {feature.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ROOFING SERVICES */}
          <section className="border-y border-line bg-deep">
            <div className="wrap grid gap-12 py-20 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="slashlabel">
                  Your roofing services
                </p>

                <h2 className="display h-md mt-5">
                  Make every service easy to understand.
                </h2>
              </div>

              <div className="lg:col-span-6 lg:col-start-7">
                <p className="leading-8 text-mist/80">
                  Homeowners visit roofing websites for
                  different reasons. Some need a roof repair.
                  Others are planning a complete replacement
                  or looking for a contractor to install a new
                  roof.
                </p>

                <p className="mt-5 leading-8 text-mist/80">
                  We can organise your website around the
                  services your business actually provides,
                  helping visitors find relevant information
                  without having to search through everything.
                </p>

                <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                  {roofingServices.map((service) => (
                    <li
                      key={service}
                      className="flex items-center gap-3 border-b border-line pb-3 text-bone/90"
                    >
                      <Check
                        className="h-4 w-4 shrink-0 text-cyan"
                        aria-hidden
                      />
                      {service}
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-sm leading-6 text-mist/60">
                  Your website will focus on the services
                  your roofing company actually offers.
                </p>
              </div>
            </div>
          </section>

          {/* PROJECT GALLERY AND TRUST */}
          <section className="section">
            <div className="wrap grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <Photo
                  kind={ind.art}
                  alt="Residential roofing project showcasing completed roofing work"
                  className="aspect-[4/3] rounded-xl border border-line-strong"
                />
              </div>

              <div className="lg:col-span-5 lg:col-start-8">
                <p className="slashlabel">
                  Show the quality of your work
                </p>

                <h2 className="display h-md mt-5">
                  Let homeowners see what your business can do.
                </h2>

                <p className="mt-5 leading-8 text-mist/80">
                  Roofing is a visual service. Homeowners
                  want to know what your completed projects
                  look like before they decide to contact you.
                </p>

                <p className="mt-5 leading-8 text-mist/80">
                  We can organise your real project photographs
                  into a clean portfolio, alongside customer
                  feedback, relevant qualifications and other
                  information that helps visitors understand
                  your business.
                </p>

                <p className="mt-5 leading-8 text-mist/80">
                  No invented testimonials or claims. Your
                  website should represent the actual quality
                  and experience of your roofing company.
                </p>
              </div>
            </div>
          </section>

          {/* SEO SECTION */}
          <section className="border-y border-line bg-deep">
            <div className="wrap grid gap-10 py-20 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="slashlabel">
                  Roofing website SEO
                </p>

                <h2 className="display h-md mt-5">
                  Give your roofing business a clearer path to Google visibility.
                </h2>
              </div>

              <div className="lg:col-span-6 lg:col-start-7">
                <p className="leading-8 text-mist/80">
                  Having a website is a starting point.
                  Helping search engines understand what your
                  roofing company does is another important part
                  of building your online presence.
                </p>

                <p className="mt-5 leading-8 text-mist/80">
                  We consider important foundations such as
                  descriptive page titles, useful headings,
                  relevant service content, image descriptions,
                  mobile usability and a clear site structure.
                </p>

                <p className="mt-5 leading-8 text-mist/80">
                  If your business serves specific towns or
                  regions, your website can also explain where
                  you work and which residential roofing services
                  you provide in those areas.
                </p>

                <p className="mt-5 leading-8 text-mist/80">
                  SEO takes time and depends on competition
                  and other factors. We focus on building a
                  solid foundation rather than promising
                  guaranteed rankings.
                </p>
              </div>
            </div>
          </section>

          {/* PROCESS */}
          <section className="section">
            <div className="wrap">
              <div className="max-w-2xl">
                <p className="slashlabel">
                  How we work
                </p>

                <h2 className="display h-md mt-5">
                  From your roofing business to a finished website.
                </h2>
              </div>

              <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    number: "01",
                    title: "Understand your business",
                    description:
                      "We learn about your roofing services, ideal customers, projects and business goals.",
                  },
                  {
                    number: "02",
                    title: "Plan the website",
                    description:
                      "We organise the pages, content and features your roofing business needs.",
                  },
                  {
                    number: "03",
                    title: "Design and develop",
                    description:
                      "We create a professional, responsive website that presents your business clearly.",
                  },
                  {
                    number: "04",
                    title: "Launch your website",
                    description:
                      "We prepare your website for launch and make sure the important details are in place.",
                  },
                ].map((step) => (
                  <article
                    key={step.number}
                    className="border-t border-line pt-6"
                  >
                    <span className="font-display text-sm text-cyan">
                      {step.number}
                    </span>

                    <h3 className="display mt-5 text-2xl tracking-tight">
                      {step.title}
                    </h3>

                    <p className="mt-4 leading-7 text-mist/80">
                      {step.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="border-y border-line bg-deep">
            <div className="wrap grid gap-12 py-20 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="slashlabel">
                  Common questions
                </p>

                <h2 className="display h-md mt-5">
                  Roofing website design FAQs.
                </h2>

                <p className="mt-5 leading-7 text-mist/80">
                  Some answers to common questions about
                  building a professional website for
                  a roofing company.
                </p>
              </div>

              <div className="lg:col-span-7 lg:col-start-6">
                <div className="divide-y divide-line border-y border-line">
                  {roofingFaqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="group py-6"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-5">
                        <h3 className="display text-xl tracking-tight">
                          {faq.question}
                        </h3>

                        <span className="shrink-0 text-cyan transition-transform group-open:rotate-45">
                          <span className="text-2xl">+</span>
                        </span>
                      </summary>

                      <p className="mt-5 max-w-2xl leading-7 text-mist/80">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ROOFING CTA */}
          <section className="section">
            <div className="wrap">
              <div className="border border-line-strong rounded-2xl bg-deep p-8 md:p-12">
                <p className="slashlabel">
                  Let's talk about your roofing business
                </p>

                <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-8">
                    <h2 className="display h-md">
                      Ready for a website that reflects the quality of your roofing work?
                    </h2>

                    <p className="mt-5 max-w-2xl leading-8 text-mist/80">
                      Tell us about your roofing business,
                      the services you provide and what you
                      want your website to achieve. Let's
                      discuss how Worbix can help.
                    </p>
                  </div>

                  <div className="lg:col-span-4 lg:flex lg:justify-end">
                    <CTA href={booking.page}>
                      Let's discuss your website
                    </CTA>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* EXISTING INDUSTRY IMAGE SECTION */}
      <section className="border-y border-line bg-deep">
        <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-12">
          <Photo
            kind={ind.art}
            alt={`${ind.name} project`}
            className="aspect-[4/3] rounded-xl border border-line-strong lg:col-span-5"
          />

          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="display h-md">
              Your website should look like your best job.
            </h2>

            <p className="lede mt-5 text-mist">
              We use your real projects and your real services,
              and present them so a new customer can quickly
              see what you do, where you do it, and how to
              reach you.
            </p>
          </div>
        </div>
      </section>

      {/* OTHER INDUSTRIES */}
      <section className="section">
        <div className="wrap">
          <h2 className="display h-sm">
            Other trades we work with
          </h2>

          <ul className="mt-6 flex flex-wrap gap-3">
            {others.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/industries/${other.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 font-display transition-colors hover:border-cyan hover:text-cyan"
                >
                  {other.name}

                  <ArrowUpRight
                    className="h-4 w-4"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FINAL CTA */}
      <Rise>
        <CTABand />
      </Rise>
    </>
  );
}
