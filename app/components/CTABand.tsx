import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { booking, site } from "../lib/site";

/** Closing call to action. Split headline with a round booking button between the lines. */
export function CTABand({ line1 = "Let’s talk", line2 = "about your business." }: { line1?: string; line2?: string }) {
  return (
    <section className="relative overflow-hidden border-t border-line bg-deep" aria-labelledby="cta-heading">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="wrap section relative">
        <p className="slashlabel">Ready to talk? </p>
        <h2 id="cta-heading" className="display h-xl mt-6">
          <span className="flex flex-wrap items-center gap-x-6 gap-y-4">
            {line1}
            <Link
              href={booking.page}
              aria-label="Book a discovery call"
              className="group relative inline-grid h-[0.95em] w-[0.95em] shrink-0 place-items-center rounded-full bg-cyan text-ink transition-transform duration-500 ease-[var(--ease-out)] hover:scale-105 text-[clamp(3.2rem,9vw,8.5rem)]"
            >
              <ArrowUpRight className="h-[38%] w-[38%] transition-transform duration-500 ease-[var(--ease-out)] group-hover:rotate-45" strokeWidth={1.75} />
            </Link>
          </span>
          <span className="block text-bone/55">{line2}</span>
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-12">
          <p className="lede text-mist md:col-span-5">
            Book a discovery call and tell us what’s not working online. We’ll talk it through and recommend a next step. No pressure and no jargon.
          </p>
          <p className="text-mist md:col-span-4 md:col-start-9">
            Prefer to write?{" "}
            <Link href="/contact" className="text-bone underline decoration-cyan underline-offset-4 hover:text-cyan">
              Send a message
            </Link>{" "}
            or email{" "}
            <a href={`mailto:${site.email}`} className="text-bone underline decoration-cyan underline-offset-4 hover:text-cyan">
              {site.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
