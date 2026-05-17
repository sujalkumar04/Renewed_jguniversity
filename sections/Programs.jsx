"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Briefcase,
  Code,
  BarChart3,
  Bot,
  Monitor,
  Scale,
  GraduationCap,
  BookOpen,
  ShieldCheck,
  FlaskConical,
  Cpu,
  Blocks,
  Rocket,
  Megaphone,
  Layers,
  ArrowRight,
} from "lucide-react";

/* ── Programme data ── */
const tabs = ["Undergraduate", "Postgraduate", "Doctoral", "Certificate"];

const programs = {
  Undergraduate: [
    { name: "BBA", duration: "3 Years · 6 Semesters", icon: Briefcase },
    { name: "BCA", duration: "3 Years · 6 Semesters", icon: Code },
    { name: "B.Com (Hons)", duration: "4 Years · 8 Semesters", icon: BarChart3 },
    { name: "B.Tech (AI & ML)", duration: "4 Years · 8 Semesters", icon: Bot },
    { name: "B.Tech (CS)", duration: "4 Years · 8 Semesters", icon: Monitor },
    { name: "iMBA", duration: "5 Years · 10 Semesters", icon: Briefcase },
    { name: "LL.B", duration: "3 Years · 6 Semesters", icon: Scale },
  ],
  Postgraduate: [
    { name: "MBA", duration: "2 Years · 4 Semesters", icon: Briefcase },
    { name: "MCA", duration: "2 Years · 4 Semesters", icon: Code },
    { name: "M.Com (Hons)", duration: "2 Years · 4 Semesters", icon: BarChart3 },
    { name: "MSc Cyber Security", duration: "2 Years · 4 Semesters", icon: ShieldCheck },
    { name: "MSc Forensic Science", duration: "2 Years · 4 Semesters", icon: FlaskConical },
  ],
  Doctoral: [
    { name: "Ph.D in Commerce", duration: "3–5 Years", icon: BarChart3 },
    { name: "Ph.D in Management", duration: "3–5 Years", icon: Briefcase },
    { name: "Ph.D in Computing", duration: "3–5 Years", icon: Cpu },
    { name: "Ph.D in Law", duration: "3–5 Years", icon: Scale },
  ],
  Certificate: [
    { name: "Data Science & AI", duration: "6 Months", icon: Bot },
    { name: "Digital Marketing", duration: "6 Months", icon: Megaphone },
    { name: "Cyber Security", duration: "6 Months", icon: ShieldCheck },
    { name: "Blockchain", duration: "6 Months", icon: Blocks },
    { name: "Full Stack Development", duration: "6 Months", icon: Layers },
  ],
};

/* ── colour accent per tab ── */
const tabAccent = {
  Undergraduate: {
    pill: "bg-primary text-white shadow-primary/25",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    border: "group-hover:border-primary/20",
    btn: "text-primary hover:bg-primary/5",
  },
  Postgraduate: {
    pill: "bg-accent-dark text-white shadow-accent-dark/25",
    iconBg: "bg-accent/10",
    iconColor: "text-accent-dark",
    border: "group-hover:border-accent/20",
    btn: "text-accent-dark hover:bg-accent/5",
  },
  Doctoral: {
    pill: "bg-primary-dark text-white shadow-primary-dark/25",
    iconBg: "bg-primary-dark/10",
    iconColor: "text-primary-dark",
    border: "group-hover:border-primary-dark/20",
    btn: "text-primary-dark hover:bg-primary-dark/5",
  },
  Certificate: {
    pill: "bg-primary-light text-white shadow-primary-light/25",
    iconBg: "bg-primary-light/10",
    iconColor: "text-primary-light",
    border: "group-hover:border-primary-light/20",
    btn: "text-primary-light hover:bg-primary-light/5",
  },
};

/* ── animation variants ── */
const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
  exit: {},
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -12,
    scale: 0.97,
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

export default function Programs() {
  const [activeTab, setActiveTab] = useState("Undergraduate");
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const accent = tabAccent[activeTab];

  return (
    <section
      id="programs"
      ref={sectionRef}
      className="relative overflow-hidden bg-surface-alt py-24 sm:py-32"
    >
      {/* Decorative corner blobs */}
      <div className="pointer-events-none absolute -left-32 top-0 h-[400px] w-[400px] rounded-full bg-primary/[0.03] blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[400px] w-[400px] rounded-full bg-accent/[0.03] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Header ── */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.span
            variants={fadeUp(0)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary"
          >
            <GraduationCap className="h-3.5 w-3.5" />
            Academic Excellence
          </motion.span>

          <motion.h2
            variants={fadeUp(0.08)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Our{" "}
            <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
              Programs
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp(0.15)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="mt-4 text-base text-foreground-muted sm:text-lg"
          >
            Industry-aligned programmes designed for tomorrow&apos;s careers —
            choose your path to excellence.
          </motion.p>
        </div>

        {/* ── Tab filters ── */}
        <motion.div
          variants={fadeUp(0.22)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-12 flex flex-wrap justify-center gap-2 sm:gap-3"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 sm:px-6 sm:text-base ${
                  isActive
                    ? `${tabAccent[tab].pill} shadow-lg`
                    : "bg-white text-foreground-muted shadow-sm hover:text-foreground hover:shadow-md"
                }`}
              >
                {tab}
                {isActive && (
                  <motion.span
                    layoutId="programs-tab-indicator"
                    className="absolute inset-0 rounded-xl border-2 border-white/30"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}
              </button>
            );
          })}
        </motion.div>

        {/* ── Program cards grid ── */}
        <div className="mt-12 min-h-[320px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={gridVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {programs[activeTab].map((prog) => (
                <motion.div
                  key={prog.name}
                  variants={cardVariants}
                  className={`group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 ${accent.border}`}
                >
                  {/* Hover shimmer */}
                  <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-primary/[0.02] transition-all duration-500 group-hover:scale-[3]" />

                  <div className="relative z-10">
                    {/* Icon */}
                    <div
                      className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${accent.iconBg}`}
                    >
                      <prog.icon className={`h-5 w-5 ${accent.iconColor}`} />
                    </div>

                    {/* Name */}
                    <h3 className="text-lg font-bold text-foreground">
                      {prog.name}
                    </h3>

                    {/* Duration */}
                    <p className="mt-1 text-sm text-foreground-muted">
                      {prog.duration}
                    </p>

                    {/* CTA */}
                    <button
                      className={`mt-5 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${accent.btn}`}
                    >
                      Learn More
                      <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Bottom CTA ── */}
        <motion.div
          variants={fadeUp(0.35)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-16 text-center"
        >
          <p className="mb-4 text-foreground-muted">
            Not sure which program is right for you?
          </p>
          <button className="inline-flex items-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-sm font-semibold text-surface-dark shadow-lg shadow-accent/20 transition-all duration-200 hover:bg-accent-light hover:shadow-accent/40 active:scale-[0.97]">
            Take Free Psychometric Test
            <Rocket className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
