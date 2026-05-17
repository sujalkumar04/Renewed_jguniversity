"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, CalendarDays, Building2, Globe } from "lucide-react";

/* ── highlight cards data ── */
const highlights = [
  {
    icon: ShieldCheck,
    value: "UGC",
    label: "Approved",
    accent: "bg-primary/10 text-primary",
  },
  {
    icon: CalendarDays,
    value: "1965",
    label: "Established Since",
    accent: "bg-accent/10 text-accent-dark",
  },
  {
    icon: Building2,
    value: "17+",
    label: "Colleges",
    accent: "bg-primary-light/10 text-primary-light",
  },
  {
    icon: Globe,
    value: "Global",
    label: "Recognition",
    accent: "bg-accent/10 text-accent-dark",
  },
];

/* ── animation helpers ── */
const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

const scaleIn = (delay = 0) => ({
  hidden: { opacity: 0, scale: 0.88 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

export default function About() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-40px" });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-24 sm:py-32"
    >
      {/* Subtle decorative elements */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary/[0.03] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-accent/[0.04] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Two-column layout ── */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left — Text */}
          <div>
            {/* Section label */}
            <motion.span
              variants={fadeUp(0)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              About Us
            </motion.span>

            {/* Heading */}
            <motion.h2
              variants={fadeUp(0.1)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              Welcome to{" "}
              <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
                JG University
              </span>
            </motion.h2>

            {/* Divider accent */}
            <motion.div
              variants={fadeUp(0.18)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="mt-5 h-1 w-16 rounded-full bg-accent"
            />

            {/* Description */}
            <motion.p
              variants={fadeUp(0.25)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="mt-6 text-base leading-relaxed text-foreground-muted sm:text-lg"
            >
              JG University is a{" "}
              <strong className="font-semibold text-foreground">
                New Age Tech-Driven University
              </strong>{" "}
              offering programmes that evolve as per future industry demand,
              enabling students to transition into employment or
              self-employment seamlessly.
            </motion.p>

            <motion.p
              variants={fadeUp(0.32)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="mt-4 text-base leading-relaxed text-foreground-muted sm:text-lg"
            >
              A{" "}
              <strong className="font-semibold text-foreground">
                UGC approved
              </strong>{" "}
              university sponsored by the{" "}
              <span className="font-medium text-primary">
                ASIA Charitable Trust
              </span>
              , which has been in the field of education since 1965 —
              successfully managing 17 colleges and 3 schools.
            </motion.p>

            {/* Inline CTA */}
            <motion.div
              variants={fadeUp(0.4)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="mt-8 flex flex-wrap gap-4"
            >
              <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all duration-200 hover:bg-primary-light hover:shadow-primary/30 active:scale-[0.97]">
                Explore Programmes
              </button>
              <button className="inline-flex items-center gap-2 rounded-xl border border-primary/15 bg-primary/5 px-6 py-3 text-sm font-semibold text-primary transition-all duration-200 hover:bg-primary/10 active:scale-[0.97]">
                Learn More
              </button>
            </motion.div>
          </div>

          {/* Right — Visual composition with Photos */}
          <motion.div
            variants={scaleIn(0.2)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="relative mt-8 w-full flex items-center justify-center lg:mt-0 lg:justify-end"
          >
            {/* Decorative ring — hidden on mobile to avoid layout issues */}
            <div className="absolute left-1/2 top-1/2 -z-10 hidden h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-primary/10 sm:block" />

            {/* Photo staggered layout */}
            <div className="relative grid w-full grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-6 lg:w-11/12">
              
              {/* Photo 1 */}
              <div className="group relative h-64 w-full overflow-hidden rounded-3xl bg-gray-100 shadow-xl shadow-primary/10 sm:mt-12 sm:h-80">
                <Image
                  src="/images/about/photo1.png"
                  alt="Students Collaborating"
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 30vw"
                />
                <div className="absolute inset-0 bg-primary/10 opacity-0 mix-blend-overlay transition-opacity duration-300 group-hover:opacity-100" />
              </div>

              {/* Photo 2 */}
              <div className="group relative h-64 w-full overflow-hidden rounded-3xl bg-gray-100 shadow-xl shadow-primary/10 sm:mb-12 sm:h-80">
                <Image
                  src="/images/about/photo2.png"
                  alt="Beautiful Campus"
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 30vw"
                />
                <div className="absolute inset-0 bg-primary/10 opacity-0 mix-blend-overlay transition-opacity duration-300 group-hover:opacity-100" />
              </div>

              {/* Floating accent card — top-right */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -right-2 -top-4 z-20 rounded-2xl border border-white bg-white/95 px-4 py-3 shadow-xl shadow-primary/10 backdrop-blur-sm sm:-right-8 sm:-top-8"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10">
                    <ShieldCheck className="h-4 w-4 text-accent-dark" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">
                      UGC Approved
                    </p>
                    <p className="text-[10px] text-foreground-muted">
                      Recognised University
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating accent card — bottom-left */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute -bottom-4 -left-2 z-20 rounded-2xl border border-white bg-white/95 px-4 py-3 shadow-xl shadow-primary/10 backdrop-blur-sm sm:-bottom-8 sm:-left-8"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
                    <CalendarDays className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">
                      Since 1965
                    </p>
                    <p className="text-[10px] text-foreground-muted">
                      60+ years legacy
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* ── Highlight cards row ── */}
        <div className="mt-20 grid grid-cols-2 gap-4 sm:mt-24 sm:gap-6 lg:grid-cols-4">
          {highlights.map((item, idx) => (
            <motion.div
              key={item.label}
              variants={fadeUp(0.5 + idx * 0.1)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-surface-alt p-6 transition-all duration-300 hover:border-primary/15 hover:shadow-lg hover:shadow-primary/5"
            >
              {/* Hover shimmer */}
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/[0.03] transition-all duration-500 group-hover:scale-[2.5]" />

              <div className="relative z-10">
                <div
                  className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${item.accent}`}
                >
                  <item.icon className="h-5 w-5" />
                </div>
                <p className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 text-sm text-foreground-muted">
                  {item.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
