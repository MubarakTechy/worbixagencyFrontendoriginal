import type { ReactNode } from "react";
import { RevealLines } from "./Reveal";

/** Interior-page hero: big type, one-line context, optional aside. */
export function PageHero({
  label,
  lines,
  intro,
  children,
  size = "xl",
}: {
  label: string;
  lines: string[];
  intro: string;
  children?: ReactNode;
  size?: "xl" | "lg";
}) {
  return (
    <section className="relative overflow-hidden border-b border-line pb-16 pt-[calc(var(--header-h)+5rem)] md:pb-24 md:pt-[calc(var(--header-h)+8rem)]">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="wrap relative">
        <p className="slashlabel"> {label} </p>
        <RevealLines as="h1" lines={lines} immediate className={`display mt-6 ${size === "xl" ? "h-xl max-w-[16ch] md:max-w-[18ch]" : "h-lg max-w-5xl"}`} />
        <div className="mt-10 grid gap-8 md:grid-cols-12">
          <p className="lede text-mist md:col-span-6 md:col-start-1">{intro}</p>
          {children && <div className="md:col-span-5 md:col-start-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
