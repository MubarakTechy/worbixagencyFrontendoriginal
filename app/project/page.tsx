"use client";

import Image from "next/image";
import { useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

type Project = {
  number: string;
  name: string;
  category: string;
  location: string;
  year: string;
  image: string;
  description: string;
  services: string[];
  stack: string[];
  results: string;
};

const projects: Project[] = [
  {
    number: "04",
    name: "Mupha Interior Design",
    category: "Interior Design & Finishing",
    location: "Abuja, Nigeria",
    year: "2024",
    image: "/images/mupha.png",
    description:
      "A refined digital experience for an interior design and finishing company, showcasing its craftsmanship, services and completed projects.",
    services: [
      "Brand-led art direction",
      "Portfolio & project gallery",
      "Service pages",
      "Enquiry funnel",
    ],
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    results:
      "Structured project gallery and a clear enquiry path that turns browsers into booked consultations.",
  },
  {
    number: "01",
    name: "Jiugypsum",
    category: "Gypsum & POP Finishing",
    location: "Abuja, Nigeria",
    year: "2024",
    image: "/images/gymsom.png",
    description:
      "A website designed to present gypsum ceiling solutions, interior finishing services and the quality of the company's work.",
    services: [
      "Service catalogue",
      "Before/after showcase",
      "Quote request flow",
      "Local SEO structure",
    ],
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    results:
      "A visual catalogue that makes ceiling and POP work easy to understand and easy to request.",
  },
  {
    number: "02",
    name: "Mr Dube Construction",
    category: "Building & Construction",
    location: "South Africa",
    year: "2023",
    image: "/images/mrduba.png",
    description:
      "A practical and modern online presence highlighting building projects, construction services and professional workmanship.",
    services: [
      "Project case studies",
      "Capability overview",
      "Tender-ready contact page",
      "Mobile-first layout",
    ],
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    results:
      "A credible, mobile-first presence that communicates scale and workmanship at a glance.",
  },
  {
    number: "03",
    name: "Orchids Plumbing",
    category: "Plumbing & Heating",
    location: "United Kingdom",
    year: "2024",
    image: "/images/l17plumber.png",
    description:
      "A service-focused website created to help customers understand available plumbing and heating services and make enquiries.",
    services: [
      "Service explainer pages",
      "Emergency call-out CTA",
      "Trust & certification blocks",
      "Fast enquiry form",
    ],
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    results:
      "Clear service explanations and a prominent call-out path for urgent plumbing and heating needs.",
  },
  {
    number: "05",
    name: "The Luz Solutions",
    category: "HVAC & Technical Services",
    location: "Abuja, Nigeria",
    year: "2024",
    image: "/images/luzsolution.png",
    description:
      "A modern website for an HVAC company, presenting air conditioning, electrical and solar services through a clear customer experience.",
    services: [
      "HVAC service pages",
      "Solar & electrical sections",
      "Customer journey mapping",
      "Quote & contact flow",
    ],
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    results:
      "A clear customer journey across air conditioning, electrical and solar services.",
  },
];

/* ------------------------------------------------------------------ */
/*  MOTION VARIANTS                                                    */
/* ------------------------------------------------------------------ */

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */

export default function WorkPage() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const [active, setActive] = useState<Project | null>(null);

  return (
    <main className="min-h-screen overflow-hidden bg-[#030A1D] text-white">
      {/* HERO SECTION */}
      <section className="relative px-6 pb-20 pt-32 md:px-12 md:pb-28 md:pt-44">
        <motion.div
          aria-hidden
          style={reduceMotion ? undefined : { y: heroY }}
          className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#08D0F1]/10 blur-[140px]"
        />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="mb-8 flex items-center gap-3"
          >
            <motion.span
              variants={fadeUp}
              className="h-px w-10 bg-[#08D0F1]"
            />
            <motion.span
              variants={fadeUp}
              className="text-xs font-semibold uppercase tracking-[0.25em] text-[#08D0F1]"
            >
              Selected Projects
            </motion.span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="max-w-5xl text-5xl font-semibold leading-[1.08] tracking-tight md:text-7xl lg:text-[88px]"
          >
            Good work deserves
            <span className="block text-[#08D0F1]">to be seen.</span>
          </motion.h1>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.15 }}
            className="mt-10 flex flex-col justify-between gap-8 border-t border-white/10 pt-8 md:flex-row md:items-end"
          >
            <p className="max-w-xl text-base leading-8 text-white/60 md:text-lg">
              A selection of websites we&apos;ve designed for businesses across
              different industries. Each project is built around the brand, its
              services and the customers it wants to reach.
            </p>

            <div className="max-w-sm">
              <p className="text-sm leading-7 text-white/50">
                Want to see more of our work or discuss a project similar to
                these?
              </p>
              <a
                href="/contact"
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#08D0F1] transition-colors hover:text-white"
              >
                Contact us to view more projects
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="px-6 pb-28 pt-8 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex items-center justify-between border-b border-white/10 pb-5">
            <p className="text-sm text-white/50">
              A closer look at our work
            </p>
            <p className="text-xs uppercase tracking-widest text-white/40">
              Selected Work
            </p>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2"
          >
            {projects.map((project, index) => (
              <motion.article
                key={project.number}
                variants={fadeUp}
                custom={index}
                className="group"
              >
                {/* WEBSITE SCREENSHOT */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-[#0A142B]">
                  <motion.div
                    whileHover={reduceMotion ? undefined : { scale: 1.035 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={project.image}
                      alt={`${project.name} website designed by Worbix Agency`}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                  </motion.div>

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030A1D]/40 via-transparent to-transparent" />

                  <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-[#030A1D]/70 px-4 py-2 backdrop-blur-md">
                    <span className="text-xs tracking-widest text-white">
                      PROJECT {project.number}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActive(project)}
                    className="absolute bottom-5 right-5 rounded-full border border-white/20 bg-[#030A1D]/70 px-4 py-2 text-xs font-medium tracking-wide text-white backdrop-blur-md transition-colors duration-300 hover:border-[#08D0F1] hover:text-[#08D0F1]"
                    aria-label={`View details for ${project.name}`}
                  >
                    View details ↗
                  </button>
                </div>

                {/* PROJECT INFORMATION */}
                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[#08D0F1]">
                      {project.category}
                    </p>
                    <h2 className="text-2xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-[#08D0F1] md:text-3xl">
                      {project.name}
                    </h2>
                    <p className="mt-2 text-sm text-white/40">
                      {project.location} · {project.year}
                    </p>
                  </div>
                  <span className="mt-2 text-sm text-white/30">
                    {project.number}
                  </span>
                </div>

                <p className="mt-5 max-w-lg text-sm leading-7 text-white/55">
                  {project.description}
                </p>

                {/* SERVICE TAGS */}
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.services.slice(0, 3).map((service) => (
                    <li
                      key={service}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-white/50"
                    >
                      {service}
                    </li>
                  ))}
                  {project.services.length > 3 && (
                    <li className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-white/50">
                      +{project.services.length - 3} more
                    </li>
                  )}
                </ul>
              </motion.article>
            ))}
          </motion.div>

          {/* VIEW MORE PROMPT */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-20 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.02] px-8 py-10 md:flex-row md:items-center"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#08D0F1]">
                More work available
              </p>
              <h2 className="mt-3 max-w-xl text-2xl font-semibold tracking-tight md:text-3xl">
                Want to see more projects?
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-7 text-white/55">
                We&apos;ve worked on more brands than we can show here. Get in
                touch and we&apos;ll share the full portfolio, including work
                relevant to your industry.
              </p>
            </div>
            <a
              href="/contact"
              className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#08D0F1] px-7 py-3.5 text-sm font-semibold text-[#030A1D] transition-colors duration-300 hover:bg-white"
            >
              Contact us
              <span aria-hidden="true">↗</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="relative overflow-hidden border-t border-white/10 px-6 py-24 md:px-12 md:py-32">
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[#08D0F1]/10 blur-[130px]" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-7xl"
        >
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#08D0F1]">
            Have a project in mind?
          </p>

          <h2 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            Your business could be our next
            <span className="text-[#08D0F1]"> great project.</span>
          </h2>

          <div className="mt-10">
            <a
              href="/contact"
              className="inline-flex items-center gap-4 rounded-full bg-[#08D0F1] px-8 py-4 text-sm font-semibold text-[#030A1D] transition-all duration-300 hover:bg-white"
            >
              Let&apos;s work together
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </motion.div>
      </section>

      {/* DETAIL DRAWER */}
      <ProjectDrawer
        project={active}
        onClose={() => setActive(null)}
        reduceMotion={!!reduceMotion}
      />
    </main>
  );
}

/* ------------------------------------------------------------------ */
/*  DETAIL DRAWER                                                      */
/* ------------------------------------------------------------------ */

function ProjectDrawer({
  project,
  onClose,
  reduceMotion,
}: {
  project: Project | null;
  onClose: () => void;
  reduceMotion: boolean;
}) {
  return (
    <div
      aria-hidden={!project}
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        project ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-label={project ? `${project.name} details` : "Project details"}
        initial={false}
        animate={
          project
            ? { x: 0, opacity: 1 }
            : { x: reduceMotion ? 0 : 40, opacity: 0 }
        }
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-white/10 bg-[#050D22] p-8 md:p-10"
      >
        {project && (
          <>
            <div className="mb-8 flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-white/40">
                Project {project.number}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/70 transition-colors hover:border-[#08D0F1] hover:text-[#08D0F1]"
              >
                Close ✕
              </button>
            </div>

            <div className="relative mb-8 aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-[#0A142B]">
              <Image
                src={project.image}
                alt={`${project.name} website designed by Worbix Agency`}
                fill
                sizes="(max-width: 768px) 100vw, 576px"
                className="object-cover object-top"
              />
            </div>

            <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[#08D0F1]">
              {project.category}
            </p>
            <h3 className="text-3xl font-semibold tracking-tight">
              {project.name}
            </h3>
            <p className="mt-2 text-sm text-white/40">
              {project.location} · {project.year}
            </p>

            <p className="mt-6 text-sm leading-7 text-white/60">
              {project.description}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <h4 className="mb-3 text-xs uppercase tracking-widest text-white/40">
                  What we did
                </h4>
                <ul className="space-y-2 text-sm text-white/70">
                  {project.services.map((s) => (
                    <li key={s} className="flex gap-2">
                      <span className="text-[#08D0F1]">–</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="mb-3 text-xs uppercase tracking-widest text-white/40">
                  Stack
                </h4>
                <ul className="space-y-2 text-sm text-white/70">
                  {project.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.02] p-5">
              <h4 className="mb-2 text-xs uppercase tracking-widest text-white/40">
                Outcome
              </h4>
              <p className="text-sm leading-7 text-white/70">
                {project.results}
              </p>
            </div>

            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#08D0F1] px-6 py-3 text-sm font-semibold text-[#030A1D] transition-colors hover:bg-white"
            >
              Start a similar project
              <span aria-hidden="true">↗</span>
            </a>
          </>
        )}
      </motion.aside>
    </div>
  );
}