
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, booking, site } from "../lib/site";
import { CTA } from "./CTA";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Worbix Agency home"
      className={`flex items-center gap-2.5 ${className}`}
    >
      <Image
        src="/brand/worbix-mark-256.png"
        alt=""
        width={46}
        height={34}
        className="h-8 w-auto"
        priority
      />
      <span className="font-display text-[1.45rem] font-semibold tracking-tight">
        Worbix
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const firstLink = useRef<HTMLAnchorElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // Detect page scrolling
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);

    on();

    window.addEventListener("scroll", on, { passive: true });

    return () => window.removeEventListener("scroll", on);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll, handle Escape, and manage focus
  useEffect(() => {
    if (!open) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };

    window.addEventListener("keydown", onKey);

    const t = setTimeout(() => firstLink.current?.focus(), 80);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color,backdrop-filter] duration-300 ${
          scrolled || open
            ? "border-b border-line bg-ink/85 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
        style={{ height: "var(--header-h)" }}
      >
        <div className="wrap flex h-full items-center justify-between">
          {/* Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 lg:flex"
          >
            {nav.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`group relative px-4 py-2 font-display text-[1.02rem] font-medium tracking-tight transition-colors ${
                  isActive(l.href)
                    ? "text-cyan"
                    : "text-bone/80 hover:text-bone"
                }`}
              >
                {l.label}

                <span
                  className={`absolute inset-x-4 -bottom-0.5 h-px origin-left bg-cyan transition-transform duration-300 ease-[var(--ease-out)] ${
                    isActive(l.href)
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-3">

            {/* Desktop Book a Call Button */}
            <div className="hidden lg:block">
              <CTA href={booking.page} className="!py-2.5">
                Book a call
              </CTA>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              ref={toggle}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-11 w-11 place-items-center rounded-full border border-line-strong lg:hidden"
            >
              {open ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col bg-ink pt-[calc(var(--header-h)+1.5rem)] lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{
              duration: 0.55,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            <div className="grid-bg absolute inset-0" aria-hidden />

            <nav
              aria-label="Mobile"
              className="wrap relative flex flex-1 flex-col justify-between pb-10"
            >
              {/* Mobile Navigation Links */}
              <ul>
                {[{ label: "Home", href: "/" }, ...nav].map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.15 + i * 0.05,
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="border-b border-line"
                  >
                    <Link
                      ref={i === 0 ? firstLink : undefined}
                      href={l.href}
                      aria-current={
                        pathname === l.href ? "page" : undefined
                      }
                      className={`display flex items-center justify-between py-3.5 text-[2.1rem] ${
                        pathname === l.href
                          ? "text-cyan"
                          : "text-bone"
                      }`}
                    >
                      {l.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              {/* Mobile Book a Call Button */}
              <div className="space-y-5">
                <CTA
                  href={booking.page}
                  className="w-full justify-between"
                >
                  Book a call
                </CTA>

                <a
                  href={`mailto:${site.email}`}
                  className="block text-mist underline-offset-4 hover:text-cyan hover:underline"
                >
                  {site.email}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
