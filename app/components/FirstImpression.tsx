"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const states = {
  today: {
    label: "A weak first impression",
    thoughts: [
      "I can’t tell what they actually do.",
      "Is this business still running?",
      "I can’t find a way to ask for a quote.",
      "I’ll check the next company.",
    ],
  },
  better: {
    label: "A stronger one",
    thoughts: [
      "They do the work I need, and it’s clear.",
      "I can see real projects that look like mine.",
      "There’s an obvious way to ask for a quote.",
      "I’ll get in touch.",
    ],
  },
} as const;

type Key = keyof typeof states;

/** Interactive wireframe: the same business, seen two ways. Purely illustrative, with no claims or numbers. */
export function FirstImpression() {
  const [mode, setMode] = useState<Key>("today");
  const good = mode === "better";

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-5">
        <div role="group" aria-label="Choose a version of the website" className="inline-flex rounded-full border border-line-strong p-1">
          {(Object.keys(states) as Key[]).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={mode === k}
              onClick={() => setMode(k)}
              className={`rounded-full px-5 py-2.5 font-display text-[0.98rem] font-medium tracking-tight transition-colors duration-300 ${
                mode === k ? "bg-cyan text-ink" : "text-bone/75 hover:text-bone"
              }`}
            >
              {states[k].label}
            </button>
          ))}
        </div>

        <p className="mt-8 text-mist">What a potential customer is thinking:</p>
        <ul className="mt-3 divide-y divide-line border-y border-line" aria-live="polite">
          {states[mode].thoughts.map((t, i) => (
            <motion.li
              key={mode + i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
              className="display py-4 text-[clamp(1.3rem,2.3vw,1.8rem)] leading-tight tracking-tight"
            >
              “{t}”
            </motion.li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-mist">Illustration only. The point is how quickly a visitor decides.</p>
      </div>

      <div className="lg:col-span-7">
        <div className="overflow-hidden rounded-xl border border-line-strong bg-deep">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-bone/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-bone/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-bone/20" />
            <span className="ml-3 h-5 flex-1 rounded-full bg-bone/[0.06]" />
          </div>

          <div className={`p-5 transition-colors duration-500 md:p-7 ${good ? "bg-ink" : "bg-steel/30"}`}>
            {/* nav */}
            <div className="flex items-center justify-between">
              <div className={`h-4 w-20 rounded-sm transition-colors duration-500 ${good ? "bg-cyan" : "bg-bone/25"}`} />
              <div className="flex items-center gap-3 text-xs">
                {good ? (
                  ["Services", "Projects", "Areas"].map((n) => (
                    <span key={n} className="hidden text-bone/70 sm:inline">{n}</span>
                  ))
                ) : (
                  <span className="h-2 w-10 rounded-sm bg-bone/15" />
                )}
                <span
                  className={`rounded-full px-3 py-1.5 font-display text-[0.8rem] font-medium transition-all duration-500 ${
                    good ? "bg-cyan text-ink" : "bg-bone/10 text-transparent"
                  }`}
                >
                  Request a quote
                </span>
              </div>
            </div>

            {/* hero */}
            <div className="mt-8 grid gap-5 md:grid-cols-5">
              <div className="md:col-span-3">
                {good ? (
                  <>
                    <p className="display text-[clamp(1.4rem,3vw,2.3rem)]">Roofing and repairs you can see for yourself.</p>
                    <p className="mt-3 text-sm text-mist">Clear services, real projects, and a simple way to get in touch.</p>
                    <span className="mt-4 inline-block rounded-full bg-cyan px-4 py-2 font-display text-sm font-medium text-ink">Get a quote</span>
                  </>
                ) : (
                  <div className="space-y-2.5 pt-1">
                    <div className="h-5 w-4/5 rounded-sm bg-bone/20" />
                    <div className="h-5 w-3/5 rounded-sm bg-bone/20" />
                    <div className="h-2.5 w-full rounded-sm bg-bone/10" />
                    <div className="h-2.5 w-11/12 rounded-sm bg-bone/10" />
                    <div className="h-2.5 w-2/3 rounded-sm bg-bone/10" />
                  </div>
                )}
              </div>
              <div className={`aspect-[4/3] rounded-md transition-all duration-500 md:col-span-2 ${good ? "border border-cyan/50 bg-gradient-to-br from-steel to-deep" : "bg-bone/10 blur-[2px]"}`} />
            </div>

            {/* services + gallery */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className={`rounded-md p-3 transition-colors duration-500 ${good ? "border border-line bg-deep" : "bg-bone/[0.07]"}`}>
                  {good ? (
                    <>
                      <p className="font-display text-sm font-medium">{["Repairs", "Replacements", "Inspections"][i]}</p>
                      <div className="mt-2 h-2 w-4/5 rounded-sm bg-bone/10" />
                    </>
                  ) : (
                    <>
                      <div className="h-2.5 w-3/5 rounded-sm bg-bone/15" />
                      <div className="mt-2 h-2 w-full rounded-sm bg-bone/10" />
                    </>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-sm transition-all duration-500 ${
                    good ? "border border-cyan/30 bg-gradient-to-br from-steel to-navy" : "bg-bone/10 opacity-60 blur-[1.5px]"
                  }`}
                />
              ))}
            </div>
            <p className="mt-3 text-xs text-mist">{good ? "Recent projects" : ""}&nbsp;</p>
          </div>
        </div>
      </div>
    </div>
  );
}
