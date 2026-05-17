"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

/* ── alumni data ── */
const testimonials = [
  {
    name: "Jigardan Gadhvi",
    role: "Celebrity Singer",
    initials: "JG",
    color: "from-accent to-accent-dark",
    quote:
      "JG University gave me the confidence and creative space to pursue my passion. The environment nurtures talent and pushes you to think beyond boundaries. I owe a big part of my journey to the foundation I built here.",
  },
  {
    name: "Parth Rupareliya",
    role: "Art Director",
    initials: "PR",
    color: "from-primary to-primary-light",
    quote:
      "I am honored to share my experience as an alumnus of JG. My time at JG was one of my most fulfilling and life-changing experiences. They offer an exceptional academic curriculum that emphasises both theoretical and practical learning.",
  },
  {
    name: "Parth Raval",
    role: "Creative Producer, Colors Gujarati",
    initials: "PR",
    color: "from-accent-dark to-accent",
    quote:
      "The creative exposure and industry-aligned curriculum at JG University prepared me for the fast-paced media world. The practical projects and mentorship from faculty gave me a head start in my career.",
  },
  {
    name: "Yatendra Sinh Joddha",
    role: "Technical Lead, TCS",
    initials: "YJ",
    color: "from-primary-dark to-primary",
    quote:
      "JG University's tech-driven approach and hands-on labs equipped me with skills that made me industry-ready from day one. The interdisciplinary learning model truly sets it apart from other institutions.",
  },
  {
    name: "Disha Thaker",
    role: "Project Associate, Cognizant",
    initials: "DT",
    color: "from-primary-light to-primary",
    quote:
      "The experiential learning methodology and internship opportunities at JG University helped me land my dream role. The faculty's real-world expertise made every lecture genuinely impactful.",
  },
  {
    name: "Krishna Soni",
    role: "Assistant Manager, ICICI Bank",
    initials: "KS",
    color: "from-accent to-accent-light",
    quote:
      "JG's commerce and management programmes are second to none. The case-study approach and industry visits gave me practical knowledge that I apply every single day in the banking sector.",
  },
];

/* ── responsive visible count hook ── */
function useVisibleCount() {
  const [count, setCount] = useState(1);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1024) setCount(3);
      else if (window.innerWidth >= 640) setCount(2);
      else setCount(1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return count;
}

/* ── animation variants ── */
const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

export default function Testimonials() {
  const visibleCount = useVisibleCount();
  const maxIndex = testimonials.length - visibleCount;
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0); // -1 left, 1 right
  const autoRef = useRef(null);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const go = useCallback(
    (dir) => {
      setDirection(dir);
      setCurrent((prev) => {
        const next = prev + dir;
        if (next < 0) return maxIndex;
        if (next > maxIndex) return 0;
        return next;
      });
    },
    [maxIndex]
  );

  const goTo = (idx) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };

  /* auto-play */
  useEffect(() => {
    autoRef.current = setInterval(() => go(1), 5000);
    return () => clearInterval(autoRef.current);
  }, [go]);

  /* pause on hover */
  const pause = () => clearInterval(autoRef.current);
  const resume = () => {
    clearInterval(autoRef.current);
    autoRef.current = setInterval(() => go(1), 5000);
  };

  /* slide variants */
  const slideVariants = {
    enter: (d) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d) => ({ x: d > 0 ? -80 : 80, opacity: 0 }),
  };

  const visible = testimonials.slice(current, current + visibleCount);
  /* handle wrapping when near end */
  if (visible.length < visibleCount) {
    visible.push(
      ...testimonials.slice(0, visibleCount - visible.length)
    );
  }

  /* dot count = total possible positions */
  const dotCount = maxIndex + 1;

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative overflow-hidden bg-surface-alt py-24 sm:py-32"
    >
      {/* Decorative */}
      <div className="pointer-events-none absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-accent/[0.03] blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[350px] w-[350px] rounded-full bg-primary/[0.03] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Header ── */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.span
            variants={fadeUp(0)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary"
          >
            <Quote className="h-3.5 w-3.5" />
            Testimonials
          </motion.span>

          <motion.h2
            variants={fadeUp(0.08)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            What Our{" "}
            <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
              Alumni Say
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp(0.15)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="mt-4 text-base text-foreground-muted sm:text-lg"
          >
            Hear from our graduates who are making an impact across industries
            worldwide.
          </motion.p>
        </div>

        {/* ── Carousel ── */}
        <motion.div
          variants={fadeUp(0.25)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-14"
          onMouseEnter={pause}
          onMouseLeave={resume}
        >
          <div className="relative">
            {/* Cards */}
            <div className="overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {visible.map((t, idx) => (
                    <div
                      key={`${current}-${idx}`}
                      className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:border-primary/10 hover:shadow-lg hover:shadow-primary/5 sm:p-8"
                    >
                      {/* Decorative quote mark */}
                      <div className="pointer-events-none absolute -right-3 -top-3 text-7xl font-serif leading-none text-primary/[0.04]">
                        &ldquo;
                      </div>

                      {/* Quote */}
                      <p className="relative z-10 text-sm leading-relaxed text-foreground-muted sm:text-base">
                        &ldquo;{t.quote}&rdquo;
                      </p>

                      {/* Divider */}
                      <div className="my-5 h-px w-full bg-gray-100" />

                      {/* Author */}
                      <div className="flex items-center gap-3">
                        {/* Avatar */}
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${t.color} text-sm font-bold text-white shadow-md`}
                        >
                          {t.initials}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-foreground">
                            {t.name}
                          </p>
                          <p className="text-xs text-foreground-muted">
                            {t.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* ── Arrows ── */}
            <button
              onClick={() => go(-1)}
              aria-label="Previous testimonials"
              className="absolute -left-3 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white p-2.5 shadow-md transition-all duration-200 hover:border-primary/20 hover:shadow-lg sm:-left-5 sm:flex"
            >
              <ChevronLeft className="h-5 w-5 text-foreground-muted" />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next testimonials"
              className="absolute -right-3 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white p-2.5 shadow-md transition-all duration-200 hover:border-primary/20 hover:shadow-lg sm:-right-5 sm:flex"
            >
              <ChevronRight className="h-5 w-5 text-foreground-muted" />
            </button>
          </div>

          {/* ── Dots ── */}
          <div className="mt-8 flex items-center justify-center gap-2">
            {Array.from({ length: dotCount }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => goTo(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className="group/dot relative p-1"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    idx === current
                      ? "w-7 bg-primary"
                      : "w-2 bg-primary/20 group-hover/dot:bg-primary/40"
                  }`}
                />
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
