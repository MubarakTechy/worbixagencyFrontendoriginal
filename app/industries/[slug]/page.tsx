import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { industries, industryBySlug } from "../../content/industries";
import { PageHero } from "../../components/PageHero";
import { Photo } from "../../components/Photo";
import { CTA } from "../../components/CTA";
import { CTABand } from "../../components/CTABand";
import { Rise } from "../../components/Reveal";
import { booking } from "../../lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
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


export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const ind = industryBySlug(slug);
  if (!ind) notFound();
  const others = industries.filter((i) => i.slug !== ind.slug);

  return (
    <>
      <PageHero
        size="lg"
        label={ind.name}
        lines={[ind.seoHeading || ind.headline]}
        intro={`${ind.headline} ${ind.problem}`}
      />
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="slashlabel">What your customers are asking </p>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {ind.visitorThinks.map((q) => (
                <li key={q} className="display py-5 text-[clamp(1.3rem,2.2vw,1.8rem)] leading-tight tracking-tight">
                  “{q}”
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="slashlabel"> What we build for {ind.name.toLowerCase()} businesses </p>
            <ul className="mt-6 space-y-4">
              {ind.weBuild.map((w) => (
                <li key={w} className="flex gap-4 border-b border-line pb-4 text-[1.1rem] text-bone/90">
                  <Check className="mt-1.5 h-5 w-5 shrink-0 text-cyan" aria-hidden />
                  {w}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTA href={booking.page}>Talk about your business</CTA>
              <CTA href="/services" variant="ghost">See our services</CTA>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-deep">
        <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-12">
          <Photo kind={ind.art} alt={`${ind.name} project`}className="aspect-[4/3] rounded-xl border border-line-strong lg:col-span-5" />
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="display h-md">Your website should look like your best job.</h2>
            <p className="lede mt-5 text-mist">
              We use your real projects and your real services, and present them so a new customer can quickly see what you do, where you do it, and how to reach you.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="display h-sm">Other trades we work with</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/industries/${o.slug}`} className="inline-block rounded-full border border-line-strong px-5 py-2.5 font-display transition-colors hover:border-cyan hover:text-cyan">
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Rise><CTABand /></Rise>
    </>
  );
}
