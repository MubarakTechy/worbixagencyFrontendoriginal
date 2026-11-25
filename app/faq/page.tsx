import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";
import { FaqList } from "../components/FaqList";
import { CTABand } from "../components/CTABand";
import { Rise } from "../components/Reveal";
import { faqs } from "../content/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about working with Worbix: who we work with, how projects run, redesigns, what we need from you, support, and how to get started.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        label="FAQ"
        lines={["Questions you", "might have."]}
        intro="Straight answers about how we work. If yours isn’t here, ask us."
      />
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-9"><FaqList items={faqs} /></div>
        </div>
      </section>
      <Rise><CTABand line2="and ask us anything." /></Rise>
    </>
  );
}
