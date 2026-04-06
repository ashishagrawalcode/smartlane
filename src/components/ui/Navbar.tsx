"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Mission", href: "#mission" },
  { label: "The Problem", href: "#gridlock" },
  { label: "Solution", href: "#solution" },
  { label: "Technology", href: "#iot" },
  { label: "Community", href: "#app" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const lenis = (window as unknown as Record<string, { scrollTo?: (el: Element, opts: object) => void }>).lenis;
      if (lenis?.scrollTo) {
        lenis.scrollTo(target, { offset: -80, duration: 1.4 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <motion.header
        ref={navRef}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.0, 0, 0.2, 1], delay: 0.2 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-[rgba(13,14,21,0.85)] backdrop-blur-xl border-b border-white/[0.06]"
            : "bg-transparent"
        )}
      >
        <div className="container-main">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* Logo */}
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="flex items-center gap-3 group"
            >
              {/* Pulse dot */}
              <div className="relative w-2.5 h-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[var(--green)] animate-pulse-dot" />
                <div className="absolute inset-0 rounded-full bg-[var(--green)] opacity-30 scale-150 animate-ping" />
              </div>

              <span
                className="font-ui text-white font-semibold tracking-[0.12em] uppercase text-[0.9rem]"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Safe
                <span style={{ color: "var(--green)" }}>Path</span>
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="relative px-4 py-2 group"
                  style={{ fontFamily: "var(--font-ui)" }}
                >
                  <span
                    className="text-[var(--text-secondary)] group-hover:text-white transition-colors duration-200 text-sm font-medium tracking-[0.08em] uppercase"
                  >
                    {link.label}
                  </span>
                  {/* Hover underline */}
                  <span className="absolute bottom-1 left-4 right-4 h-px bg-[var(--cyan)] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </a>
              ))}
            </nav>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-4">
              {/* CTA button */}
              <a
                href="#app"
                onClick={(e) => handleNavClick(e, "#app")}
                className="hidden md:inline-flex btn btn-outline-cyan text-xs py-2 px-5"
              >
                View Demo
              </a>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden flex flex-col gap-1.5 w-6"
                aria-label="Toggle menu"
              >
                <motion.span
                  animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                  className="block h-px w-6 bg-white origin-center transition-all duration-200"
                />
                <motion.span
                  animate={menuOpen ? { opacity: 0, x: -8 } : { opacity: 1, x: 0 }}
                  className="block h-px w-4 bg-white"
                />
                <motion.span
                  animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                  className="block h-px w-6 bg-white origin-center transition-all duration-200"
                />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed top-16 left-0 right-0 z-40 md:hidden"
            style={{
              background: "rgba(13, 14, 21, 0.97)",
              backdropFilter: "blur(24px)",
              borderBottom: "0.5px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="container-main py-6 flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.2 }}
                  className="py-3 text-[var(--text-secondary)] hover:text-white transition-colors border-b border-white/[0.04]"
                  style={{
                    fontFamily: "var(--font-ui)",
                    fontSize: "0.95rem",
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="#app"
                onClick={(e) => handleNavClick(e, "#app")}
                className="mt-4 btn btn-primary text-center justify-center"
              >
                View Demo
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}