
"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

declare global {
  interface Window {
    gtag?: (
      command: string,
      eventName: string,
      parameters?: Record<string, string | boolean>
    ) => void;
  }
}

type Variant = "primary" | "ghost" | "dark";

const styles: Record<Variant, string> = {
  primary: "bg-cyan text-ink hover:bg-bone",
  ghost: "border border-line-strong text-bone hover:border-cyan hover:text-cyan",
  dark: "bg-paper-ink text-bone hover:bg-cyan-deep",
};

export function CTA({
  href,
  children,
  variant = "primary",
  className = "",
  arrow = true,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
}) {
  const cls = `group inline-flex items-center gap-3 rounded-full py-3.5 pl-6 pr-4 font-display text-[1.02rem] font-medium tracking-tight transition-colors duration-300 ${styles[variant]} ${className}`;

  const isWhatsApp = /^(https?:\/\/)?(wa\.me|api\.whatsapp\.com)/i.test(href);

  const handleClick = () => {
    if (!isWhatsApp || !window.gtag) return;

    window.gtag("event", "whatsapp_click", {
      link_url: href,
      link_text:
        typeof children === "string"
          ? children
          : "WhatsApp CTA",
      debug_mode: true,
    });
  };

  const inner = (
    <>
      <span>{children}</span>

      {arrow && (
        <span
          className="relative grid h-8 w-8 place-items-center overflow-hidden rounded-full bg-ink/10 group-hover:bg-ink/15"
          aria-hidden
        >
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-5 group-hover:-translate-y-5" />

          <ArrowUpRight className="absolute h-4 w-4 -translate-x-5 translate-y-5 transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      )}
    </>
  );

  if (/^(mailto:|https?:)/.test(href)) {
    return (
      <a
        href={href}
        className={cls}
        onClick={handleClick}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={
          href.startsWith("http")
            ? "noopener noreferrer"
            : undefined
        }
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
