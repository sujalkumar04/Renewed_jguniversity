"use client";

import { GraduationCap, MapPin, Mail, Phone, ArrowUpRight, Heart, Globe } from "lucide-react";
import { FaFacebook, FaInstagram, FaXTwitter, FaLinkedin, FaYoutube, FaWhatsapp } from "react-icons/fa6";

const quickLinks = [
  { label: "About Us", href: "#about" },
  { label: "Campus", href: "#campus" },
  { label: "Why Us", href: "#strengths" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Partners", href: "#partners" },
  { label: "Contact Us", href: "#contact" },
];

const programLinks = [
  { label: "BBA / BCA / B.Com", href: "#programs" },
  { label: "B.Tech (AI & ML)", href: "#programs" },
  { label: "MBA / MCA", href: "#programs" },
  { label: "MSc Cyber Security", href: "#programs" },
  { label: "Ph.D Programmes", href: "#programs" },
  { label: "Certificate Courses", href: "#programs" },
];

const socials = [
  { icon: FaFacebook, href: "#", name: "Facebook" },
  { icon: FaInstagram, href: "#", name: "Instagram" },
  { icon: FaWhatsapp, href: "#", name: "WhatsApp" },
  { icon: FaXTwitter, href: "#", name: "Twitter" },
  { icon: FaLinkedin, href: "#", name: "LinkedIn" },
  { icon: FaYoutube, href: "#", name: "YouTube" },
];

function scrollTo(href) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-[#070e1f]">
      {/* Subtle top border glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      {/* Background texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        {/* ── Main grid ── */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1 — Brand */}
          <div className="lg:col-span-1">
            <button
              onClick={() => scrollTo("#home")}
              className="group flex items-center gap-2.5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-bold tracking-tight text-white">
                  JG University
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                  Excellence by Choice
                </span>
              </div>
            </button>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/40">
              A New Age Tech-Driven University in Ahmedabad, Gujarat — preparing
              students for tomorrow&apos;s careers through innovation and
              experiential learning.
            </p>

            {/* Social icons */}
            <div className="mt-6 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-white/40 ring-1 ring-white/[0.06] transition-all duration-200 hover:bg-primary/20 hover:text-accent-light hover:ring-primary/30"
                >
                  <s.icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/40 transition-colors duration-200 hover:text-accent-light"
                  >
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-200 group-hover:opacity-100" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Programs */}
          <div>
            <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
              Programs
            </h4>
            <ul className="space-y-3">
              {programLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/40 transition-colors duration-200 hover:text-accent-light"
                  >
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-200 group-hover:opacity-100" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-white/40">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent/70" />
                <span>
                  ASIA Campus, Drive In Rd, Thaltej,
                  <br />
                  Ahmedabad 380054, Gujarat, India
                </span>
              </li>
              <li>
                <a
                  href="mailto:info@jguni.in"
                  className="flex items-center gap-3 text-sm text-white/40 transition-colors duration-200 hover:text-accent-light"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent/70" />
                  info@jguni.in
                </a>
              </li>
              <li>
                <a
                  href="mailto:admission@jguni.in"
                  className="flex items-center gap-3 text-sm text-white/40 transition-colors duration-200 hover:text-accent-light"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent/70" />
                  admission@jguni.in
                </a>
              </li>
              <li>
                <a
                  href="tel:+917567756758"
                  className="flex items-center gap-3 text-sm text-white/40 transition-colors duration-200 hover:text-accent-light"
                >
                  <Phone className="h-4 w-4 shrink-0 text-accent/70" />
                  +91 7567 7567 58/59
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] py-6 sm:flex-row">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} JG University. All rights
            reserved.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-white/30">
            Designed with{" "}
            <Heart className="inline h-3 w-3 fill-red-500 text-red-500" /> by
            Students of JG University
          </p>
        </div>
      </div>
    </footer>
  );
}
