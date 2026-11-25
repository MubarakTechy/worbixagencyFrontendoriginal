import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, ExternalLink, Mail, MessageSquare, Video } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { booking, site } from "../lib/site";

export const metadata: Metadata = {
  title: "Book a discovery call",
  description:
    "Schedule a discovery call with Worbix Agency to talk through your home service or construction business and what you want from your website.",
  alternates: { canonical: "/book-a-call" },
};

const steps = [
  { icon: CalendarCheck, t: "Pick a time", d: "Choose any open slot in the calendar. It shows times in your own timezone." },
  { icon: MessageSquare, t: "Tell us about your business", d: "Add a few details when you book so we can prepare and make the call useful." },
  { icon: Video, t: "We talk it through", d: "We look at what isn’t working online and recommend a clear next step. No pressure." },
];

/** Adds embed options for Cal.com without breaking other providers or existing query params. */
function embedUrl(raw: string) {
  try {
    const u = new URL(raw);
    if (u.hostname.endsWith("cal.com")) {
      u.searchParams.set("embed", "true");
      if (!u.searchParams.has("theme")) u.searchParams.set("theme", "dark");
      if (!u.searchParams.has("layout")) u.searchParams.set("layout", "month_view");
    }
    return u.toString();
  } catch {
    return raw;
  }
}

export default function BookPage() {
  return (
    <>
      <PageHero
        label="Book a call"
        lines={["Let’s talk about", "your business."]}
        intro="Pick a time that suits you, right here. The call is a conversation about your business and your goals, not a sales script."
      />

      <section className="section">
        <div className="wrap grid items-start gap-12 lg:grid-cols-12">
          {/* Left: what happens */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="slashlabel"> How it works </p>
            <ol className="mt-6 divide-y divide-line border-y border-line">
              {steps.map((s, i) => (
                <li key={s.t} className="flex gap-4 py-6">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line-strong text-cyan">
                    <s.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h2 className="font-display text-xl font-medium tracking-tight">
                      <span className="text-mist">{i + 1}. </span>
                      {s.t}
                    </h2>
                    <p className="mt-1 text-mist">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-8 text-mist">
              Prefer to write first?{" "}
              <Link href="/contact" className="text-bone underline decoration-cyan underline-offset-4 hover:text-cyan">
                Send a message
              </Link>{" "}
              or email{" "}
              <a href={`mailto:${site.email}`} className="text-bone underline decoration-cyan underline-offset-4 hover:text-cyan">
                {site.email}
              </a>
              .
            </p>
          </aside>

          {/* Right: booking calendar */}
          <div className="lg:col-span-8">
            {booking.isConfigured ? (
              <>
                <div className="overflow-hidden rounded-2xl border border-line-strong bg-deep shadow-[0_30px_80px_-30px_rgb(8_208_241/0.25)]">
                  <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 md:px-7">
                    <div>
                      <h2 className="font-display text-lg font-medium tracking-tight">Choose a time</h2>
                      <p className="text-sm text-mist">Discovery call with Worbix Agency</p>
                    </div>
                    <span className="hidden items-center gap-2 text-sm text-mist sm:flex">
                      <span className="h-2 w-2 rounded-full bg-cyan" aria-hidden /> Instant confirmation by email
                    </span>
                  </div>

                  <div className="relative min-h-[760px] md:min-h-[720px]">
                    {/* Shown behind the calendar while it loads */}
                    <div className="absolute inset-0 grid place-items-center text-mist" aria-hidden>
                      <span className="animate-pulse font-display">Loading calendar…</span>
                    </div>Online booking is being set up.

                    <iframe
                      src={embedUrl(booking.url)}
                      title="Schedule a discovery call with Worbix Agency"
                      loading="lazy"
                      className="relative block h-[760px] w-full md:h-[720px]"
                    />
                  </div>
                </div>

                <p className="mt-4 text-sm text-mist">
                  Calendar not loading?{" "}
                  <a
                    href={booking.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-cyan underline underline-offset-4"
                  >
                    Open it in a new tab <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </p>
              </>
            ) : (
              <div className="rounded-2xl border border-dashed border-line-strong bg-deep p-8 md:p-12" role="status">
                <h2 className="display h-md">Online booking is being set up.</h2>
                <p className="mt-4 max-w-lg text-mist">
                  The scheduling calendar isn’t connected yet. In the meantime, send us a message or email and we’ll arrange a time with you directly.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${site.email}?subject=Discovery%20call`}
                    className="inline-flex items-center gap-3 rounded-full bg-cyan px-6 py-3.5 font-display font-medium text-ink transition-colors hover:bg-bone"
                  >
                    <Mail className="h-5 w-5" aria-hidden /> Email us to book
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center rounded-full border border-line-strong px-6 py-3.5 font-display font-medium transition-colors hover:border-cyan hover:text-cyan"
                  >
                    Use the contact form
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}