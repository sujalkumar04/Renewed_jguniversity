"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

export default function Leaders() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="leaders" className="relative overflow-hidden bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <motion.span
            variants={fadeUp(0)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary"
          >
            <Star className="h-3.5 w-3.5" />
            Leadership
          </motion.span>
          <motion.h2
            variants={fadeUp(0.1)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Our <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">Leaders</span>
          </motion.h2>
        </div>

        <div className="flex flex-col gap-12 sm:gap-16">
          {/* Leader 1 */}
          <motion.div
            ref={ref}
            variants={fadeUp(0.2)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="group relative flex flex-col gap-8 rounded-3xl bg-white p-6 shadow-xl shadow-primary/[0.04] ring-1 ring-gray-100 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/[0.08] lg:flex-row lg:items-start lg:p-10"
          >
            {/* Image container */}
            <div className="relative h-72 w-full shrink-0 overflow-hidden rounded-2xl bg-gray-100 sm:h-80 lg:w-72">
              <Image
                src="/images/leaders/mp_chandran.png"
                alt="M.P Chandran"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 300px"
              />
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/10" />
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col justify-center">
              <div className="mb-4 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
                <h3 className="text-2xl font-bold text-foreground sm:text-3xl">M.P Chandran</h3>
                <span className="inline-flex rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold tracking-wide text-primary">
                  President, JG University
                </span>
              </div>
              <p className="mb-8 text-base leading-relaxed text-foreground-muted sm:text-lg">
                M.P Chandran is a postgraduate in management, with more than 30 years of experience in senior and board-level positions in public and private sectors in India and abroad. He is the Chairperson of the Education Task Force, Gujarat Chamber of Commerce and Industry. He is also the chairman of ASIA Charitable Trust (ACT). ACT owns and successfully runs 3 schools, 17 colleges, and JG University.
              </p>
              <button className="group/btn inline-flex items-center gap-2 self-start rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all duration-200 hover:bg-primary-light hover:shadow-primary/30 active:scale-95">
                View President&apos;s Message
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
              </button>
            </div>
          </motion.div>

          {/* Leader 2 */}
          <motion.div
            variants={fadeUp(0.4)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="group relative flex flex-col gap-8 rounded-3xl bg-white p-6 shadow-xl shadow-primary/[0.04] ring-1 ring-gray-100 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/[0.08] lg:flex-row-reverse lg:items-start lg:p-10"
          >
            {/* Image container */}
            <div className="relative h-72 w-full shrink-0 overflow-hidden rounded-2xl bg-gray-100 sm:h-80 lg:w-72">
              <Image
                src="/images/leaders/dr_dani.png"
                alt="Dr. CA Achyut Dani"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 300px"
              />
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/10" />
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col justify-center">
              <div className="mb-4 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
                <h3 className="text-2xl font-bold text-foreground sm:text-3xl">Dr. CA Achyut Dani</h3>
                <span className="inline-flex rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold tracking-wide text-primary">
                  Director-General and Provost
                </span>
              </div>
              <p className="mb-8 text-base leading-relaxed text-foreground-muted sm:text-lg">
                Dr. CA Achyut Dani has more than 21 years of experience and expertise in academics and industry. He holds a doctorate in management and commerce and is also a research guide. He has been a fellow member of the Committee for Review of Education and Training (CRET) of the Institute of Chartered Accountants of India, a senior mentor and faculty at Academic Staff College, Gujarat University.
              </p>
              <button className="group/btn inline-flex items-center gap-2 self-start rounded-xl border-2 border-primary bg-transparent px-6 py-2.5 text-sm font-semibold text-primary transition-all duration-200 hover:bg-primary/5 active:scale-95">
                View DG&apos;s Message
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
