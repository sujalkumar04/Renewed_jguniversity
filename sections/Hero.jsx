"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Play, Award, School, BookCheck, CalendarClock } from "lucide-react";

/* ── floating gradient blobs ── */
function Blobs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Large blob — top-right */}
      <motion.div
        className="absolute -right-32 -top-32 h-[600px] w-[600px] rounded-full bg-accent/8 blur-3xl"
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Medium blob — bottom-left */}
      <motion.div
        className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-primary-light/10 blur-3xl"
        animate={{
          x: [0, -30, 25, 0],
          y: [0, 25, -20, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Small accent blob — center */}
      <motion.div
        className="absolute left-1/2 top-1/3 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-accent/5 blur-2xl"
        animate={{
          x: [0, 50, -50, 0],
          y: [0, -40, 30, 0],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

/* ── tiny floating particles (client side only) ── */
function Particles() {
  const [mounted, setMounted] = useState(false);
  const [dots, setDots] = useState([]);

  useEffect(() => {
    setMounted(true);
    setDots(
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        size: Math.random() * 3 + 1,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        duration: Math.random() * 6 + 8,
        delay: Math.random() * 4,
      }))
    );
  }, []);

  if (!mounted) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((d) => (
        <motion.span
          key={d.id}
          className="absolute rounded-full bg-white/20"
          style={{
            width: `${d.size}px`,
            height: `${d.size}px`,
            left: d.left,
            top: d.top,
          }}
          animate={{
            y: [0, -30, 10, 0],
            opacity: [0, 0.6, 0.3, 0],
          }}
          transition={{
            duration: d.duration,
            repeat: Infinity,
            delay: d.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

/* ── grid pattern overlay ── */
function GridOverlay() {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.03]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }}
    />
  );
}

/* ── stat items for the bottom bar ── */
const stats = [
  { icon: School, value: "17+", label: "Colleges" },
  { icon: BookCheck, value: "3", label: "Schools" },
  { icon: Award, value: "UGC", label: "Approved" },
  { icon: CalendarClock, value: "1965", label: "Since" },
];

/* ── animation variants ── */
const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const scaleFade = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const statsBar = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 1 },
  },
};

const heroSlides = [
  "/images/hero/bg.png",
  "/images/hero/bg2.png",
  "/images/hero/bg3.png",
  "/images/hero/bg4.png",
  "/images/hero/bg5.png",
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  /* Auto-advance slides every 3 seconds */
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#0b1a3b]"
    >
      {/* Background Image Slideshow */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={heroSlides[currentSlide]}
              alt="JG University Campus"
              fill
              priority={currentSlide === 0}
              className="object-cover"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-br from-[#0b1a3b]/90 via-primary-dark/80 to-primary/60" />
      </div>

      {/* Background visual effects */}
      <Blobs />
      <Particles />
      <GridOverlay />

      {/* ── Hero content Wrapper ── */}
      <div className="flex w-full flex-1 flex-col items-center justify-center pt-28 pb-8 z-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="relative mx-auto w-full max-w-5xl px-4 text-center sm:px-6 lg:px-8"
        >
        {/* Badge */}
        <motion.div variants={fadeUp} className="mb-8 inline-flex">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-accent-light backdrop-blur-md sm:text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-light" />
            </span>
            Admissions Open 2025-26
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={fadeUp}
          className="text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Shape Your Future at{" "}
          <span className="relative">
            <span className="relative z-10 bg-gradient-to-r from-accent-light via-accent to-accent-dark bg-clip-text text-transparent">
              JG University
            </span>
            <motion.span
              className="absolute -bottom-1 left-0 right-0 h-3 rounded-full bg-accent/15 blur-sm sm:h-4"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
              style={{ originX: 0 }}
            />
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={fadeUp}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg md:text-xl"
        >
          A New Age Tech-Driven University in Ahmedabad, Gujarat — preparing
          students for tomorrow&apos;s careers through innovation, industry
          partnerships, and experiential learning.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            onClick={() => scrollTo("#programs")}
            className="group inline-flex items-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-sm font-semibold text-surface-dark shadow-xl shadow-accent/20 transition-all duration-200 hover:bg-accent-light hover:shadow-accent/40 active:scale-[0.97] sm:text-base"
          >
            Explore Programs
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>

          <button
            onClick={() => scrollTo("#campus")}
            className="group inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white/40 hover:bg-white/10 active:scale-[0.97] sm:text-base"
          >
            <Play className="h-4 w-4 text-accent-light transition-transform duration-200 group-hover:scale-110" />
            Take a Virtual Tour
          </button>
        </motion.div>
        </motion.div>
      </div>

      {/* ── Stats bar ── */}
      <motion.div
        variants={statsBar}
        initial="hidden"
        animate="visible"
        className="w-full z-10"
      >
        <div className="mx-auto max-w-5xl px-4 pb-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-lg sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-white/10 sm:p-0">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 1.2 + idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-center gap-3 px-5 py-4 sm:justify-center sm:py-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10">
                  <stat.icon className="h-5 w-5 text-accent-light" />
                </div>
                <div>
                  <p className="text-xl font-bold text-white sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="text-xs text-white/50">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-28 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:bottom-32 sm:flex"
      >
        <span className="text-[10px] font-medium uppercase tracking-widest text-white/30">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-7 w-4 rounded-full border border-white/20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mx-auto mt-1.5 h-1.5 w-1 rounded-full bg-accent-light"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
