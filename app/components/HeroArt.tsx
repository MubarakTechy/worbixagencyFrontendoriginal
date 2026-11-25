"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * The one orchestrated moment on the site: a house elevation draws itself in
 * the same thin cyan line as the logo, then three nodes appear on an arc
 * (the logo's orbit, used here as a sun path over the roof).
 */
export function HeroArt({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const draw = (delay: number, dur = 1.6) => ({
    initial: reduce ? false : { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { duration: dur, delay, ease: [0.65, 0, 0.35, 1] as const },
  });
  const pop = (delay: number) => ({
    initial: reduce ? false : { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
  });
  const s = { stroke: "currentColor", fill: "none", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

  return (
    <svg viewBox="0 0 760 460" className={className} role="img" aria-label="Line drawing of a house with a roof, windows and a door, with a sun path arcing overhead" preserveAspectRatio="xMaxYMax meet">
      {/* ground */}
      <motion.path d="M10 420H750" {...s} {...draw(0.3, 1.2)} opacity={0.5} />
      {/* sun path with nodes (echoes the logo orbit) */}
      <motion.path d="M70 300C170 90 470 20 700 150" {...s} strokeDasharray="2 9" {...draw(1.6, 1.8)} />
      <motion.circle cx="188" cy="168" r="6" fill="currentColor" {...pop(2.4)} style={{ transformOrigin: "188px 168px" }} />
      <motion.circle cx="395" cy="82" r="9" fill="currentColor" {...pop(2.6)} style={{ transformOrigin: "395px 82px" }} />
      <motion.circle cx="590" cy="104" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" {...pop(2.8)} style={{ transformOrigin: "590px 104px" }} />
      {/* body */}
      <motion.path d="M150 420V235H610V420" {...s} {...draw(0.5)} />
      {/* roof */}
      <motion.path d="M110 245L380 105L650 245" {...s} strokeWidth={2.2} {...draw(0.9)} />
      <motion.path d="M150 235L380 120L610 235" {...s} opacity={0.45} {...draw(1.1)} />
      {/* chimney */}
      <motion.path d="M500 175V120H545V200" {...s} {...draw(1.2, 1)} />
      {/* door */}
      <motion.path d="M340 420V320H420V420M340 345H420" {...s} {...draw(1.3, 1.2)} />
      <motion.circle cx="406" cy="372" r="2.4" fill="currentColor" {...pop(2.2)} style={{ transformOrigin: "406px 372px" }} />
      {/* windows */}
      <motion.path d="M190 285H290V360H190ZM240 285V360M190 322H290" {...s} {...draw(1.4, 1.2)} />
      <motion.path d="M470 285H570V360H470ZM520 285V360M470 322H570" {...s} {...draw(1.5, 1.2)} />
      {/* attic window */}
      <motion.circle cx="380" cy="190" r="22" {...s} {...draw(1.6, 1)} />
      {/* dimension line */}
      <motion.path d="M150 445H610M150 437V453M610 437V453" {...s} strokeWidth={1} opacity={0.6} {...draw(2.0, 1.2)} />
    </svg>
  );
}
