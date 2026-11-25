"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2, AlertCircle } from "lucide-react";
import { site, booking } from "../lib/site";
import { industries } from "../content/industries";
import { CTA } from "./CTA";

const helpOptions = [
  "A new website",
  "Redesigning my current website",
  "A focused landing page",
  "Improving how my site performs",
  "Ongoing updates and support",
  "I’m not sure yet",
];
const businessTypes = [...industries.map((i) => i.name), "Another home service business"];

type Values = {
  name: string; business: string; email: string; websiteUrl: string;
  businessType: string; needHelpWith: string; message: string; company: string; // company = honeypot
};
type Errors = Partial<Record<keyof Values, string>>;
const empty: Values = { name: "", business: "", email: "", websiteUrl: "", businessType: "", needHelpWith: "", message: "", company: "" };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Enter your name.";
  if (v.business.trim().length < 2) e.business = "Enter your business name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Enter a valid email address, like name@example.com.";
  if (v.websiteUrl.trim()) {
    try {
      const u = new URL(/^https?:\/\//i.test(v.websiteUrl.trim()) ? v.websiteUrl.trim() : `https://${v.websiteUrl.trim()}`);
      if (!u.hostname.includes(".")) throw new Error();
    } catch {
      e.websiteUrl = "Enter a valid website address, or leave this blank.";
    }
  }
  if (!v.businessType) e.businessType = "Choose the type of business you run.";
  if (!v.needHelpWith) e.needHelpWith = "Choose what you need help with.";
  if (v.message.trim().length < 10) e.message = "Tell us a little more (at least a sentence).";
  return e;
}

const field = "mt-2 w-full rounded-lg border bg-deep px-4 py-3.5 text-bone placeholder:text-mist/70 transition-colors focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/30";

export function ContactForm() {
  const [v, setV] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const set = (k: keyof Values, val: string) => {
    const next = { ...v, [k]: val };
    setV(next);
    if (touched[k]) setErrors(validate(next));
  };
  const blur = (k: keyof Values) => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(v));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (v.company) return; // honeypot: bots only
    const errs = validate(v);
    setErrors(errs);
    setTouched({ name: true, business: true, email: true, websiteUrl: true, businessType: true, needHelpWith: true, message: true });
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStatus("loading");
    try {
    const res = await fetch(`${site.apiBaseUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: v.name.trim(),
          business: v.business.trim(),
          email: v.email.trim(),
          websiteUrl: v.websiteUrl.trim(),
          hasWebsite: v.websiteUrl.trim() ? "yes" : "no",
          businessType: v.businessType,
          needHelpWith: v.needHelpWith,
          challenge: "",
          phone: "",
          message: v.message.trim(),
        }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  const err = (k: keyof Values) => (touched[k] ? errors[k] : undefined);
  const props = (k: keyof Values) => ({
    id: `f-${k}`,
    name: k,
    value: v[k],
    onBlur: () => blur(k),
    onChange: (ev: { target: { value: string } }) => set(k, ev.target.value),
    "aria-invalid": err(k) ? true : undefined,
    "aria-describedby": err(k) ? `e-${k}` : undefined,
    className: `${field} ${err(k) ? "border-red-400" : "border-line-strong"}`,
  });
  const Err = ({ k }: { k: keyof Values }) =>
    err(k) ? (
      <p id={`e-${k}`} className="mt-1.5 flex items-start gap-1.5 text-sm text-red-300" role="alert">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {errors[k]}
      </p>
    ) : null;

  if (status === "success") {
    return (
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-cyan/50 bg-deep p-8 md:p-10" role="status">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-cyan text-ink"><Check className="h-6 w-6" aria-hidden /></span>
        <h2 className="display h-md mt-6">Message sent.</h2>
        <p className="mt-4 max-w-md text-mist">
          Thanks, {v.name.split(" ")[0]}. We’ve received your details and will reply to {v.email} as soon as we can. If you’d rather pick a time to talk, you can book a call now.
        </p>
        <div className="mt-8"><CTA href={booking.page}>Book a discovery call</CTA></div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby={status === "error" ? "form-error" : undefined}>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className="font-display text-[0.98rem] font-medium">Your name</label>
          <input {...props("name")} type="text" autoComplete="name" required />
          <Err k="name" />
        </div>
        <div>
          <label htmlFor="f-business" className="font-display text-[0.98rem] font-medium">Business name</label>
          <input {...props("business")} type="text" autoComplete="organization" required />
          <Err k="business" />
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="f-email" className="font-display text-[0.98rem] font-medium">Email address</label>
          <input {...props("email")} type="email" autoComplete="email" inputMode="email" required />
          <Err k="email" />
        </div>
        <div>
          <label htmlFor="f-websiteUrl" className="font-display text-[0.98rem] font-medium">Website <span className="font-sans font-normal text-mist">(optional)</span></label>
          <input {...props("websiteUrl")} type="text" autoComplete="url" inputMode="url" placeholder="yourbusiness.com" />
          <Err k="websiteUrl" />
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="f-businessType" className="font-display text-[0.98rem] font-medium">Type of business</label>
          <select {...props("businessType")} required>
            <option value="">Select one</option>
            {businessTypes.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
          <Err k="businessType" />
        </div>
        <div>
          <label htmlFor="f-needHelpWith" className="font-display text-[0.98rem] font-medium">What do you need help with?</label>
          <select {...props("needHelpWith")} required>
            <option value="">Select one</option>
            {helpOptions.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
          <Err k="needHelpWith" />
        </div>
      </div>
      <div>
        <label htmlFor="f-message" className="font-display text-[0.98rem] font-medium">Tell us about your business and what isn’t working</label>
        <textarea {...props("message")} rows={5} required />
        <Err k="message" />
      </div>

      {/* Honeypot: hidden from people, visible to bots */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label htmlFor="f-company">Company</label>
        <input id="f-company" name="company" tabIndex={-1} autoComplete="off" value={v.company} onChange={(e) => set("company", e.target.value)} />
      </div>

      <AnimatePresence>
        {status === "error" && (
          <motion.div id="form-error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="alert" className="rounded-lg border border-red-400/60 bg-red-400/10 p-4 text-sm text-red-100">
            We couldn’t send your message just now. Please try again, or email us directly at{" "}
            <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center gap-3 rounded-full bg-cyan px-7 py-4 font-display text-[1.02rem] font-medium text-ink transition-colors hover:bg-bone disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "loading" ? (<><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Sending…</>) : "Send message"}
      </button>
    </form>
  );
}
