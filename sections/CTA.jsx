"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";

/* ── floating shapes ── */
function FloatingShapes() {
  const shapes = [
    { w: 120, h: 120, x: "8%", y: "15%", dur: 14, rot: 45, round: "30%" },
    { w: 80, h: 80, x: "85%", y: "20%", dur: 18, rot: -30, round: "50%" },
    { w: 60, h: 60, x: "70%", y: "70%", dur: 12, rot: 60, round: "25%" },
    { w: 100, h: 100, x: "15%", y: "75%", dur: 20, rot: -45, round: "50%" },
    { w: 50, h: 50, x: "50%", y: "10%", dur: 16, rot: 90, round: "40%" },
    { w: 70, h: 70, x: "35%", y: "80%", dur: 22, rot: -20, round: "50%" },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {shapes.map((s, i) => (
        <motion.div
          key={i}
          className="absolute border border-white/[0.06]"
          style={{
            width: s.w,
            height: s.h,
            left: s.x,
            top: s.y,
            borderRadius: s.round,
          }}
          animate={{
            rotate: [s.rot, s.rot + 180, s.rot + 360],
            y: [0, -25, 15, 0],
            x: [0, 15, -10, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: s.dur,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Radial glow */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.06] blur-3xl" />
    </div>
  );
}

/* ── animation variants ── */
const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-br from-[#0b1a3b] via-primary-dark to-primary py-24 sm:py-32"
    >
      <FloatingShapes />

      {/* Grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        {/* Badge */}
        <motion.div
          variants={fadeUp(0)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-6 inline-flex"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-accent-light backdrop-blur-sm sm:text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-light" />
            </span>
            Applications Now Open
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          variants={fadeUp(0.08)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
        >
          Admissions Open{" "}
          <span className="bg-gradient-to-r from-accent-light via-accent to-accent-dark bg-clip-text text-transparent">
            2026-27
          </span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          variants={fadeUp(0.16)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mx-auto mt-5 max-w-xl text-base text-white/55 sm:text-lg"
        >
          Join thousands of students building their future at JG University.
          Take the first step towards an extraordinary career.
        </motion.p>

        {/* Buttons */}
        <motion.div
          variants={fadeUp(0.24)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button className="group inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-4 text-sm font-semibold text-surface-dark shadow-xl shadow-accent/20 transition-all duration-200 hover:bg-accent-light hover:shadow-accent/40 active:scale-[0.97] sm:text-base">
            Apply Now
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>

          <button className="group inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white/40 hover:bg-white/10 active:scale-[0.97] sm:text-base">
            <Download className="h-4 w-4 text-accent-light transition-transform duration-200 group-hover:-translate-y-0.5" />
            Download Brochure
          </button>
        </motion.div>
      </div>
    </section>
  );
}
