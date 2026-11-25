"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Photo } from "./Photo";
import { pillars } from "../content/services";

/** Three pillars as a large typographic list; hover/focus swaps the illustration. */
export function PillarList() {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <ul className="lg:col-span-7">
        {pillars.map((p, i) => (
          <li key={p.id} className="border-t border-line last:border-b">
            <button
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className="group block w-full py-8 text-left md:py-10"
            >
              <span className={`display h-md block transition-colors duration-300 ${active === i ? "text-cyan" : "text-bone/70 group-hover:text-bone"}`}>
                {p.title}
              </span>
              <span
                className={`mt-4 block max-w-xl text-mist transition-[opacity,max-height] duration-500 ${
                  active === i ? "max-h-40 opacity-100" : "max-h-0 overflow-hidden opacity-0 lg:max-h-40 lg:opacity-60"
                }`}
              >
                {p.body}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="relative hidden lg:col-span-5 lg:block">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-xl border border-line-strong">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="absolute inset-0"
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0% 0 0 0)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            >
              <Photo kind={pillars[active].art} alt={pillars[active].title} className="h-full w-full" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
