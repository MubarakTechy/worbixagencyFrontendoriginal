
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type HeroBackgroundProps = {
  images: string[];
};

export function HeroBackground({ images }: HeroBackgroundProps) {
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState<string[]>([]);
  const reducedMotion = useReducedMotion();

  const available = images.filter((src) => !failed.includes(src));

  useEffect(() => {
    if (available.length <= 1 || reducedMotion) return;

    const timer = window.setInterval(() => {
       setActive((current) => (current + 1) % available.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [available.length, reducedMotion]);

  useEffect(() => {
    if (active >= available.length) {
      setActive(0);
    }
  }, [active, available.length]);

  if (!available.length) {
    return <div className="grid-bg absolute inset-0" aria-hidden="true" />;
  }

  const current = available[active] ?? available[0];

  return (
    <div
      className="absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          className="absolute inset-0"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 1.35,
            ease: "easeInOut",
          }}
        >
          <Image
            src={current}
            alt=""
            fill
            priority={active === 0}
            sizes="100vw"
            className="object-cover object-center"
            onError={() =>
              setFailed((old) =>
                old.includes(current) ? old : [...old, current]
              )
            }
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark navy overlay */}
      <div className="absolute inset-0 bg-[#030A1D]/70" />

      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#030A1D]/90 via-[#030A1D]/55 to-[#030A1D]/20" />
    </div>
  );
}
