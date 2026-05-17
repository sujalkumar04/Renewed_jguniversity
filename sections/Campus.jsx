"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Cpu, FlaskConical, BookOpen, Wifi, MapPin } from "lucide-react";

/* ── gallery tiles with photos ── */
const gallery = [
  {
    span: "col-span-2 row-span-2",
    gradient: "from-primary via-primary-dark to-[#0b1a3b]",
    label: "Main Building",
    src: "/images/campus/main_building.png",
  },
  {
    span: "col-span-1 row-span-1",
    gradient: "from-accent-dark via-accent to-accent-light",
    label: "Library",
    src: "/images/campus/library.png",
  },
  {
    span: "col-span-1 row-span-1",
    gradient: "from-primary-light via-primary to-primary-dark",
    label: "Computer Lab",
    src: "/images/campus/computer_lab.png",
  },
  {
    span: "col-span-1 row-span-1",
    gradient: "from-[#0b1a3b] via-primary-dark to-primary-light",
    label: "Auditorium",
    src: "/images/campus/auditorium.png",
  },
  {
    span: "col-span-1 row-span-1",
    gradient: "from-accent via-accent-dark to-primary",
    label: "Sports Ground",
    src: "/images/campus/sports_ground.png",
  },
  {
    span: "col-span-2 row-span-1",
    gradient: "from-primary to-primary-light",
    label: "Student Plaza",
    src: "/images/campus/student_plaza.png",
  },
];

/* ── campus facility highlights ── */
const facilities = [
  {
    icon: Cpu,
    label: "IIoT Lab",
    description: "Industrial IoT research and prototyping facility",
    accent: "bg-primary/10 text-primary",
  },
  {
    icon: FlaskConical,
    label: "R&D + Incubation",
    description: "Innovation centre for startups and research projects",
    accent: "bg-accent/10 text-accent-dark",
  },
  {
    icon: BookOpen,
    label: "Tech-enabled Library",
    description: "Digital-first library with 50,000+ resources",
    accent: "bg-primary-light/10 text-primary-light",
  },
  {
    icon: Wifi,
    label: "Wi-Fi Campus",
    description: "High-speed connectivity across the entire campus",
    accent: "bg-accent/10 text-accent-dark",
  },
];

/* ── animation helpers ── */
const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

const tileVariant = (delay = 0) => ({
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

export default function Campus() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="campus"
      ref={ref}
      className="relative overflow-hidden bg-surface-alt py-24 sm:py-32"
    >
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[450px] w-[450px] rounded-full bg-primary/[0.03] blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[350px] w-[350px] rounded-full bg-accent/[0.03] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Header ── */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.span
            variants={fadeUp(0)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary"
          >
            <MapPin className="h-3.5 w-3.5" />
            Campus Tour
          </motion.span>

          <motion.h2
            variants={fadeUp(0.08)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Life at{" "}
            <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
              JG University
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp(0.15)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="mt-4 text-base text-foreground-muted sm:text-lg"
          >
            A vibrant, tech-enabled campus designed to inspire learning,
            innovation, and community.
          </motion.p>
        </div>

        {/* ── Photo gallery grid ── */}
        <div className="mt-14 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[180px] sm:gap-4 lg:grid-cols-4 lg:auto-rows-[200px]">
          {gallery.map((tile, idx) => (
            <motion.div
              key={tile.label}
              variants={tileVariant(0.2 + idx * 0.08)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl ${tile.span}`}
            >
              {/* Image */}
              <Image
                src={tile.src}
                alt={tile.label}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, 25vw"
              />

              {/* Subtle tint overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${tile.gradient} opacity-40 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-20`}
              />

              {/* Dot-grid texture */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
                  backgroundSize: "16px 16px",
                }}
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 translate-y-2 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/90 px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm backdrop-blur-sm">
                  <MapPin className="h-3 w-3 text-primary" />
                  {tile.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Facility highlights ── */}
        <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {facilities.map((fac, idx) => (
            <motion.div
              key={fac.label}
              variants={fadeUp(0.6 + idx * 0.1)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-5 transition-all duration-300 hover:border-primary/15 hover:shadow-lg hover:shadow-primary/5 sm:p-6"
            >
              {/* Shimmer */}
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/[0.02] transition-all duration-500 group-hover:scale-[3]" />

              <div className="relative z-10 flex flex-col items-center gap-3 text-center sm:items-start sm:text-left">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${fac.accent}`}
                >
                  <fac.icon className="h-5 w-5" />
                </div>
                <h4 className="text-sm font-bold text-foreground sm:text-base">
                  {fac.label}
                </h4>
                <p className="text-xs leading-relaxed text-foreground-muted sm:text-sm">
                  {fac.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
