
import type { Metadata } from "next";
import { Mail, CalendarDays, Phone } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { ContactForm } from "../components/ContactForm";
import { CTA } from "../components/CTA";
import { site, booking } from "../lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell Worbix about your home service or construction business and what isn’t working online. We’ll reply with a recommendation for next steps.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        lines={["Tell us what", "isn’t working."]}
        intro="A few details about your business and what you need. We’ll read it properly and reply with a recommendation."
      />

      <section className="section">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <aside className="space-y-10 lg:col-span-4">
            {/* Discovery Call */}
            <div>
              <h2 className="display h-sm flex items-center gap-3">
                <CalendarDays className="h-5 w-5 text-cyan" aria-hidden />
                Rather talk it through?
              </h2>

              <p className="mt-3 text-mist">
                Pick a time for a discovery call and we’ll go through your business
                together.
              </p>

              <div className="mt-5">
                <CTA href={booking.page}>Book a discovery call</CTA>
              </div>
            </div>

            {/* Email */}
            <div className="border-t border-line pt-8">
              <h2 className="display h-sm flex items-center gap-3">
                <Mail className="h-5 w-5 text-cyan" aria-hidden />
                Email
              </h2>

              <a
                href={`mailto:${site.email}`}
                className="mt-3 inline-block text-lg text-bone underline decoration-cyan underline-offset-4 hover:text-cyan"
              >
                {site.email}
              </a>

              <p className="mt-2 text-sm text-mist">{site.locationLabel}.</p>
            </div>

            {/* Phone */}
            <div className="border-t border-line pt-8">
              <h2 className="display h-sm flex items-center gap-3">
                <Phone className="h-5 w-5 text-cyan" aria-hidden />
                Phone
              </h2>

              <div className="mt-3 space-y-3">
                <a
                  href="tel:+2347066214165"
                  className="block text-lg text-bone underline decoration-cyan underline-offset-4 hover:text-cyan"
                >
                  07066214165
                </a>

                <a
                  href="tel:+2349046810663"
                  className="block text-lg text-bone underline decoration-cyan underline-offset-4 hover:text-cyan"
                >
                  09046810663
                </a>
              </div>

              <p className="mt-3 text-sm text-mist">
                Give us a call to discuss your project.
              </p>
            </div>
          </aside>

          {/* Contact Form */}
          <div className="lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
