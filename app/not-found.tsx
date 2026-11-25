import type { Metadata } from "next";
import { CTA } from "./components/CTA";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="section relative flex min-h-[80svh] items-center pt-40">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="wrap relative">
        <p className="slashlabel">// Error 404 //</p>
        <h1 className="display h-lg mt-6 max-w-4xl">This page isn’t here, but the rest of the site is.</h1>
        <p className="lede mt-6 text-mist">The link may be old, or the address may have a typo.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <CTA href="/">Back to home</CTA>
          <CTA href="/contact" variant="ghost">Contact us</CTA>
        </div>
      </div>
    </section>
  );
}
