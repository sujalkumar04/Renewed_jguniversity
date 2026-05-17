"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, GraduationCap } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Why Us", href: "#strengths" },
  { label: "Campus", href: "#campus" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  /* ── scroll listener: toggle background ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── intersection observer: highlight active link ── */
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  /* ── lock body scroll when mobile menu is open ── */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  /* ── animation variants ── */
  const barVariants = {
    hidden: { y: -80, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      y: -16,
      transition: { duration: 0.25, ease: "easeIn" },
    },
    open: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const linkStagger = {
    open: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
    closed: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
  };

  const linkItem = {
    closed: { opacity: 0, x: -20 },
    open: { opacity: 1, x: 0 },
  };

  return (
    <>
      <motion.nav
        variants={barVariants}
        initial="hidden"
        animate="visible"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg shadow-primary/5"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-18 items-center justify-between lg:h-20">
            {/* ── Logo ── */}
            <button
              onClick={() => handleNavClick("#home")}
              className="group flex items-center gap-2.5"
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-300 ${
                  scrolled
                    ? "bg-primary text-white"
                    : "bg-white/15 text-white backdrop-blur-sm"
                }`}
              >
                <GraduationCap className="h-5 w-5" />
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className={`text-lg font-bold tracking-tight transition-colors duration-300 ${
                    scrolled ? "text-primary" : "text-white"
                  }`}
                >
                  JG University
                </span>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${
                    scrolled ? "text-accent-dark" : "text-accent-light"
                  }`}
                >
                  Excellence by Choice
                </span>
              </div>
            </button>

            {/* ── Desktop links ── */}
            <div className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => {
                const isActive =
                  activeSection === link.href.replace("#", "");
                return (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                      scrolled
                        ? isActive
                          ? "text-primary"
                          : "text-foreground-muted hover:text-primary"
                        : isActive
                        ? "text-white"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className={`absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full ${
                          scrolled ? "bg-accent" : "bg-accent-light"
                        }`}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* ── Right side: CTA + hamburger ── */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleNavClick("#contact")}
                className="hidden rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-surface-dark shadow-lg shadow-accent/25 transition-all duration-200 hover:bg-accent-light hover:shadow-accent/40 active:scale-[0.97] sm:inline-flex"
              >
                Apply Now
              </button>

              {/* Hamburger */}
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className={`relative z-50 flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-200 lg:hidden ${
                  mobileOpen
                    ? "bg-primary text-white"
                    : scrolled
                    ? "bg-primary/5 text-primary hover:bg-primary/10"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mobileOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="h-5 w-5" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="h-5 w-5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* ── Mobile menu overlay ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-surface-dark/60 backdrop-blur-sm lg:hidden"
            />

            {/* Panel */}
            <motion.div
              variants={mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed left-0 right-0 top-0 z-40 overflow-y-auto rounded-b-3xl bg-white px-6 pb-8 pt-24 shadow-2xl lg:hidden"
            >
              <motion.ul
                variants={linkStagger}
                initial="closed"
                animate="open"
                exit="closed"
                className="space-y-1"
              >
                {navLinks.map((link) => {
                  const isActive =
                    activeSection === link.href.replace("#", "");
                  return (
                    <motion.li key={link.href} variants={linkItem}>
                      <button
                        onClick={() => handleNavClick(link.href)}
                        className={`flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left text-base font-medium transition-colors duration-150 ${
                          isActive
                            ? "bg-primary/5 text-primary"
                            : "text-foreground-muted hover:bg-surface-alt hover:text-foreground"
                        }`}
                      >
                        {isActive && (
                          <span className="h-2 w-2 rounded-full bg-accent" />
                        )}
                        {link.label}
                      </button>
                    </motion.li>
                  );
                })}
              </motion.ul>

              {/* Mobile CTA */}
              <motion.div
                variants={linkItem}
                className="mt-6 border-t border-primary/10 pt-6"
              >
                <button
                  onClick={() => handleNavClick("#contact")}
                  className="w-full rounded-xl bg-accent py-3.5 text-center text-sm font-semibold text-surface-dark shadow-lg shadow-accent/25 transition-all duration-200 hover:bg-accent-light active:scale-[0.98]"
                >
                  Apply Now
                </button>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
