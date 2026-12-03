import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { Logo } from "./Header";
import { nav, site, booking } from "../lib/site";
import { industries } from "../content/industries";

function TikTokIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M19.321 5.562a5.124 5.124 0 0 1-3.006-4.197V1h-3.768v14.773a3.158 3.158 0 0 1-3.155 3.02 3.158 3.158 0 0 1-3.155-3.158 3.158 3.158 0 0 1 3.155-3.158c.329 0 .646.05.943.144V8.78a7.06 7.06 0 0 0-.943-.064C5.31 8.716 2 12.026 2 16.103s3.31 7.387 7.387 7.387 7.387-3.31 7.387-7.387V8.6a8.86 8.86 0 0 0 5.226 1.7V6.532a5.126 5.126 0 0 1-2.679-.97Z" />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink">
      <div className="wrap grid gap-12 pb-10 pt-16 md:grid-cols-12 md:pt-24">
        <div className="md:col-span-5">
          <Logo />

          <p className="mt-6 max-w-sm text-mist">
            Websites for home service and construction businesses that want
            their online presence to match the quality of their work.
          </p>

          <div className="mt-6 space-y-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 font-display text-lg text-bone underline-offset-4 hover:text-cyan hover:underline"
            >
              <Mail className="h-4 w-4" aria-hidden />
              {site.email}
            </a>

            <a
              href="https://wa.me/2347066214165"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-bone transition-colors hover:text-cyan"
              aria-label="Chat with Worbix Agency on WhatsApp"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              +234 706 621 4165
            </a>
          </div>

          <p className="mt-3 text-sm text-mist">{site.locationLabel}</p>
        </div>

        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-10 md:col-span-7 md:grid-cols-3"
        >
          <div>
            <h2 className="slashlabel mb-4">Pages</h2>
            <ul className="space-y-2.5">
              {[
                { label: "Home", href: "/" },
                ...nav,
                { label: "Book a call", href: booking.page },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-bone/85 transition-colors hover:text-cyan"
                  >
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
                  <Link
                    href={`/industries/${i.slug}`}
                    className="text-bone/85 transition-colors hover:text-cyan"
                  >
                    {i.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="slashlabel mb-4">Elsewhere</h2>
            <ul className="space-y-2.5">
              {site.social.github && (
                <li>
                  <a
                    href={site.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-bone/85 transition-colors hover:text-cyan"
                  >
                    GitHub
                  </a>
                </li>
              )}

              {site.social.linkedin && (
                <li>
                  <a
                    href={site.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-bone/85 transition-colors hover:text-cyan"
                  >
                    LinkedIn
                  </a>
                </li>
              )}

              {site.social.instagram && (
                <li>
                  <a
                    href={site.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-bone/85 transition-colors hover:text-cyan"
                  >
                    Instagram
                  </a>
                </li>
              )}

              <li>
                <a
                  href="https://www.tiktok.com/@worbix.agency"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-bone/85 transition-colors hover:text-cyan"
                >
                  <TikTokIcon />
                  TikTok
                </a>
              </li>

              <li>
                <Link
                  href="/privacy"
                  className="text-bone/85 transition-colors hover:text-cyan"
                >
                  Privacy policy
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div
        aria-hidden
        className="display pointer-events-none select-none whitespace-nowrap text-center text-[27vw] leading-[0.8] text-transparent [-webkit-text-stroke:1px_var(--line-strong)]"
      >
        Worbix
      </div>

      <div className="wrap flex flex-col items-start justify-between gap-2 border-t border-line py-6 text-sm text-mist sm:flex-row">
        <p>© {year} Worbix Agency. All rights reserved.</p>
        <p>Websites for home service and construction businesses.</p>
      </div>
    </footer>
  );
}