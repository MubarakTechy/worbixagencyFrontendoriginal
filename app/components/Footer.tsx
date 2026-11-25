import Link from "next/link";
import { Mail } from "lucide-react";
import { Logo } from "./Header";
import { nav, site, booking } from "../lib/site";
import { industries } from "../content/industries";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink">
      <div className="wrap grid gap-12 pb-10 pt-16 md:grid-cols-12 md:pt-24">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-6 max-w-sm text-mist">
            Websites for home service and construction businesses that want their online presence to match the quality of their work.
          </p>
          <a href={`mailto:${site.email}`} className="mt-6 inline-flex items-center gap-2 font-display text-lg text-bone underline-offset-4 hover:text-cyan hover:underline">
            <Mail className="h-4 w-4" aria-hidden /> {site.email}
          </a>
          
          <p className="mt-2 text-sm text-mist">{site.locationLabel}</p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 md:col-span-7 md:grid-cols-3">
          <div>
            <h2 className="slashlabel mb-4">Pages </h2>
            <ul className="space-y-2.5">
              {[{ label: "Home", href: "/" }, ...nav, { label: "Book a call", href: booking.page }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-bone/85 transition-colors hover:text-cyan">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-1">
            <h2 className="slashlabel mb-4">Industries</h2>
            <ul className="space-y-2.5">
              {industries.map((i) => (
                <li key={i.slug}>
                  <Link href={`/industries/${i.slug}`} className="text-bone/85 transition-colors hover:text-cyan">
                    {i.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="slashlabel mb-4"> Elsewhere </h2>
            <ul className="space-y-2.5">
              {site.social.github && (
                <li>
                  <a href={site.social.github} target="_blank" rel="noopener noreferrer" className="text-bone/85 transition-colors hover:text-cyan">
                    GitHub
                  </a>
                </li>
              )}
              {site.social.linkedin && (
                <li>
                  <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-bone/85 transition-colors hover:text-cyan">
                    LinkedIn
                  </a>
                </li>
              )}
              {site.social.instagram && (
                <li>
                  <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="text-bone/85 transition-colors hover:text-cyan">
                    Instagram
                  </a>
                </li>
              )}
              <li>
                <Link href="/privacy" className="text-bone/85 transition-colors hover:text-cyan">
                  Privacy policy
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div aria-hidden className="display pointer-events-none select-none whitespace-nowrap text-center text-[27vw] leading-[0.8] text-transparent [-webkit-text-stroke:1px_var(--line-strong)]">
        Worbix
      </div>

      <div className="wrap flex flex-col items-start justify-between gap-2 border-t border-line py-6 text-sm text-mist sm:flex-row">
        <p>© {year} Worbix Agency. All rights reserved.</p>
        <p>Websites for home service and construction businesses.</p>
      </div>
    </footer>
  );
}
