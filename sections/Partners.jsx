"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Handshake } from "lucide-react";

/* ── partner names ── */
const partners = [
  { name: "IBM", accent: "bg-blue-600" },
  { name: "ISRO", accent: "bg-orange-500" },
  { name: "Coding Pro", accent: "bg-emerald-600" },
  { name: "Yudiz", accent: "bg-violet-600" },
  { name: "Asian-African Chamber", accent: "bg-primary" },
  { name: "Virtual Height", accent: "bg-sky-600" },
];

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

export default function Partners() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  /* duplicate list for seamless loop */
  const doubled = [...partners, ...partners];

  return (
    <section
      id="partners"
      ref={ref}
      className="relative overflow-hidden bg-white py-24 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.span
            variants={fadeUp(0)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary"
          >
            <Handshake className="h-3.5 w-3.5" />
            Collaborations
          </motion.span>

          <motion.h2
            variants={fadeUp(0.08)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Our Trusted{" "}
            <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
              Partners
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp(0.15)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="mt-4 text-base text-foreground-muted sm:text-lg"
          >
            Industry leaders and institutions that collaborate with JG
            University to deliver future-ready education.
          </motion.p>
        </div>
      </div>

      {/* Single scrolling strip — slow, pauses on hover */}
      <motion.div
        variants={fadeUp(0.25)}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="mt-14"
      >
        <div className="group/strip relative flex overflow-hidden py-3">
          {/* Fade edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent sm:w-40" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent sm:w-40" />

          {/* Scrolling track */}
          <div className="flex shrink-0 gap-6 animate-[scroll-left_45s_linear_infinite] group-hover/strip:[animation-play-state:paused]">
            {doubled.map((p, i) => (
              <div
                key={`${p.name}-${i}`}
                className="group flex shrink-0 items-center gap-3 rounded-2xl border border-gray-100 bg-white px-6 py-4 shadow-sm transition-all duration-300 hover:border-primary/15 hover:shadow-md"
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${p.accent} text-[11px] font-bold text-white shadow-sm`}
                >
                  {p.name.slice(0, 2).toUpperCase()}
                </span>
                <span className="whitespace-nowrap text-sm font-semibold text-foreground-muted transition-colors duration-200 group-hover:text-foreground">
                  {p.name}
                </span>
              </div>
            ))}
          </div>

          {/* Duplicate for seamless wrap */}
          <div className="flex shrink-0 gap-6 animate-[scroll-left_45s_linear_infinite] group-hover/strip:[animation-play-state:paused]">
            {doubled.map((p, i) => (
              <div
                key={`dup-${p.name}-${i}`}
                className="group flex shrink-0 items-center gap-3 rounded-2xl border border-gray-100 bg-white px-6 py-4 shadow-sm transition-all duration-300 hover:border-primary/15 hover:shadow-md"
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${p.accent} text-[11px] font-bold text-white shadow-sm`}
                >
                  {p.name.slice(0, 2).toUpperCase()}
                </span>
                <span className="whitespace-nowrap text-sm font-semibold text-foreground-muted transition-colors duration-200 group-hover:text-foreground">
                  {p.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
