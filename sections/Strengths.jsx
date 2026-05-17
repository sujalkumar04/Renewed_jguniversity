"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  GitBranch,
  GraduationCap,
  Brain,
  Presentation,
  Users,
  BookOpen,
  Building2,
  Handshake,
} from "lucide-react";

/* ── feature cards data ── */
const features = [
  {
    icon: GitBranch,
    title: "Interdisciplinary Approach",
    description:
      "Students from a wide range of backgrounds connect, ideate and solve problems with different conceptual structures and methods of understanding.",
    accent: "from-accent/20 to-accent/5",
    iconBg: "bg-accent/15",
    iconColor: "text-accent-light",
  },
  {
    icon: GraduationCap,
    title: "Immersive & Experiential Learning",
    description:
      "Exposure to real-life projects to develop hands-on expertise through industry collaborations and practical training programmes.",
    accent: "from-primary-light/20 to-primary-light/5",
    iconBg: "bg-primary-light/15",
    iconColor: "text-blue-300",
  },
  {
    icon: Brain,
    title: "Whole Brain Learning Pedagogy",
    description:
      "Pedagogy that empowers learners to acquire future-proof technical skills and moulds them into creative, critical thinkers.",
    accent: "from-accent/20 to-accent/5",
    iconBg: "bg-accent/15",
    iconColor: "text-accent-light",
  },
  {
    icon: Presentation,
    title: "Faculty from Academia & Industry",
    description:
      "Inspiration by dynamic, brilliant scholars with vast academic knowledge and years of real-world industry experience.",
    accent: "from-primary-light/20 to-primary-light/5",
    iconBg: "bg-primary-light/15",
    iconColor: "text-blue-300",
  },
];

/* ── stats data ── */
const stats = [
  { icon: Users, target: 5000, suffix: "+", label: "Students" },
  { icon: BookOpen, target: 50, suffix: "+", label: "Faculty" },
  { icon: Building2, target: 17, suffix: "+", label: "Colleges" },
  { icon: Handshake, target: 10, suffix: "+", label: "Industry Partners" },
];

/* ── animated counter hook ── */
function useCounter(target, inView, duration = 2000) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const increment = target / (duration / 16);
    let raf;

    const step = () => {
      start += increment;
      if (start >= target) {
        setCount(target);
        return;
      }
      setCount(Math.floor(start));
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);

  return count;
}

/* ── single stat component ── */
function StatItem({ icon: Icon, target, suffix, label, index, inView }) {
  const count = useCounter(target, inView, 1800 + index * 200);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.55,
        delay: 0.8 + index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex flex-col items-center gap-3 px-4 py-6 sm:py-8"
    >
      {/* Icon */}
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-accent/10 group-hover:ring-accent/20">
        <Icon className="h-5 w-5 text-accent-light" />
      </div>

      {/* Value */}
      <p className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        {count.toLocaleString()}
        <span className="text-accent-light">{suffix}</span>
      </p>

      {/* Label */}
      <p className="text-sm text-white/50">{label}</p>
    </motion.div>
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

const cardVariant = (delay = 0) => ({
  hidden: { opacity: 0, y: 36, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

export default function Strengths() {
  const sectionRef = useRef(null);
  const statsRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const statsInView = useInView(statsRef, { once: true, margin: "-40px" });

  return (
    <section
      id="strengths"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-[#0b1a3b] via-primary-dark to-primary py-24 sm:py-32"
    >
      {/* ── Background textures ── */}
      <div className="pointer-events-none absolute inset-0">
        {/* Radial glow */}
        <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-light/10 blur-3xl" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

        {/* Floating accent blobs */}
        <motion.div
          className="absolute -left-20 bottom-40 h-[300px] w-[300px] rounded-full bg-accent/5 blur-3xl"
          animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-20 top-40 h-[250px] w-[250px] rounded-full bg-primary-light/8 blur-3xl"
          animate={{ y: [0, 25, 0], x: [0, -15, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Header ── */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.span
            variants={fadeUp(0)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-light backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent-light" />
            Our Strengths
          </motion.span>

          <motion.h2
            variants={fadeUp(0.08)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Why Choose{" "}
            <span className="bg-gradient-to-r from-accent-light via-accent to-accent-dark bg-clip-text text-transparent">
              JG University
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp(0.15)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="mt-4 text-base text-white/50 sm:text-lg"
          >
            A learning ecosystem built on innovation, collaboration, and
            real-world relevance.
          </motion.p>
        </div>

        {/* ── Feature cards grid ── */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {features.map((feat, idx) => (
            <motion.div
              key={feat.title}
              variants={cardVariant(0.25 + idx * 0.1)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.04] p-7 backdrop-blur-sm transition-all duration-300 hover:border-white/10 hover:bg-white/[0.07] sm:p-8"
            >
              {/* Gradient glow on hover */}
              <div
                className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${feat.accent} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
              />

              <div className="relative z-10 flex gap-5">
                {/* Icon */}
                <div
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${feat.iconBg} ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105`}
                >
                  <feat.icon className={`h-6 w-6 ${feat.iconColor}`} />
                </div>

                {/* Text */}
                <div>
                  <h3 className="text-lg font-bold text-white">{feat.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/50">
                    {feat.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Divider ── */}
        <motion.div
          variants={fadeUp(0.7)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mx-auto mt-20 h-px w-full max-w-3xl bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />

        {/* ── Stats row ── */}
        <div ref={statsRef} className="mt-12">
          <div className="grid grid-cols-2 divide-x divide-white/[0.06] rounded-2xl border border-white/[0.06] bg-white/[0.03] backdrop-blur-sm lg:grid-cols-4">
            {stats.map((stat, idx) => (
              <StatItem
                key={stat.label}
                {...stat}
                index={idx}
                inView={statsInView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
