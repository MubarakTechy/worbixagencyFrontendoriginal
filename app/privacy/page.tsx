import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";
import { site } from "../lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What information Worbix Agency collects through this website, why, and how it is handled.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    title: "What we collect",
    body: [
      "Worbix collects information only when you choose to give it to us, through the contact form on this site or by emailing us.",
      "This may include your name, business name, email address, website address, the type of business you run, what you need help with, and any message you write.",
      "If you book a call through our scheduling calendar, the details you enter there are handled by that scheduling service and shared with us so we can meet with you.",
      "We do not use advertising cookies or analytics tools on this site.",
    ],
  },
  {
    title: "Why we collect it",
    body: [
      "We use the information you submit to respond to you and to prepare for any conversation we have. We never use it for advertising, never sell it, and never share it with third parties for marketing.",
    ],
  },
  {
    title: "How we store and protect it",
    body: [
      "Form submissions are stored in our backend database and are accessible only to the Worbix team. Data sent through our forms travels over an encrypted (HTTPS) connection. We take reasonable steps to protect your information, but no online system can guarantee absolute security.",
    ],
  },
  {
    title: "How long we keep it",
    body: [
      "We keep submitted information for as long as needed to respond to your enquiry and, if you become a client, for the length of our working relationship and a reasonable period afterwards for record-keeping. If you’d like it deleted sooner, contact us and we’ll remove it.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "You can ask us at any time what information we hold about you, ask us to correct it, or ask us to delete it.",
    ],
  },
  {
    title: "Contact us about privacy",
    body: [`If you have questions about this policy or how your information is handled, email us at ${site.email}.`],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        size="lg"
        label="Privacy policy"
        lines={["Your privacy matters."]}
        intro="What we collect, why, and how it’s handled. We keep it simple: we only collect what you give us. Last updated: November 21, 2026."
      />
      <section className="section">
        <div className="wrap">
          <div className="max-w-3xl">
            {sections.map((s) => (
              <div key={s.title} className="border-t border-line py-8 first:border-t-0 first:pt-0">
                <h2 className="display h-sm">{s.title}</h2>
                <div className="mt-3 space-y-3 text-mist">
                  {s.body.map((p) => <p key={p}>{p}</p>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
