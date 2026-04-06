"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

/* ─────────────────────────────────────────────
   Animation variants
   ───────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0, 0, 0.2, 1] } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

/* ─────────────────────────────────────────────
   Magnetic link with mouse-tracking
   ───────────────────────────────────────────── */
function MagneticLink({
  href,
  children,
  external,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.3;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.3;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };

  const handleMouseLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0, 0)";
  };

  return (
    <a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-flex items-center gap-2 btn btn-ghost text-sm transition-transform duration-200"
      style={{ padding: "8px 16px" }}
    >
      {children}
      {external && (
        <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
          <path
            d="M2 9l7-7M9 2H4M9 2v5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </a>
  );
}

/* ─────────────────────────────────────────────
   Tech stack badge
   ───────────────────────────────────────────── */
function TechBadge({ label }: { label: string }) {
  return (
    <span
      className="text-data text-[11px] px-2.5 py-1 rounded"
      style={{
        background: "rgba(255,255,255,0.04)",
        color: "var(--text-muted)",
        border: "0.5px solid var(--border-subtle)",
        fontFamily: "var(--font-mono)",
      }}
    >
      {label}
    </span>
  );
}

/* ─────────────────────────────────────────────
   Data
   ───────────────────────────────────────────── */
const TECH_STACK = [
  "Next.js 15",
  "React 19",
  "Framer Motion",
  "Lenis",
  "Tailwind CSS v4",
  "ESP32-WROOM",
  "LoRa 915MHz",
  "SX1276",
  "ESP-NOW",
  "PWA",
  "Push API",
  "TypeScript",
];

const PROJECT_COMPONENTS = [
  { name: "V2I Hardware Layer", desc: "ESP32 + LoRa override transmitter in vehicle" },
  { name: "Smart Intersection", desc: "GPIO-controlled signals + servo boom barriers" },
  { name: "SafePath PWA", desc: "Community alert platform · real-time hazard map" },
  { name: "Data Intelligence", desc: "Crowdsourced hazard reporting + gamified badges" },
];

const NAV_LINKS = [
  { label: "Mission", href: "#mission" },
  { label: "The Problem", href: "#gridlock" },
  { label: "How It Works", href: "#solution" },
  { label: "Technology", href: "#iot" },
  { label: "Community App", href: "#app" },
];

/* ─────────────────────────────────────────────
   Main Footer
   ───────────────────────────────────────────── */
export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <footer
      ref={ref}
      id="footer"
      className="relative overflow-hidden"
      style={{
        background: "var(--void)",
        borderTop: "0.5px solid var(--border)",
      }}
    >
      {/* Upper footer */}
      <div className="container-main py-16 md:py-20">
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12"
        >
          {/* Brand column */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col gap-5 lg:col-span-1"
          >
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="relative w-3 h-3 flex-shrink-0">
                <div
                  className="w-3 h-3 rounded-full animate-glow-green"
                  style={{ background: "var(--green)" }}
                />
                <div
                  className="absolute inset-0 rounded-full animate-ping"
                  style={{ background: "var(--green)", opacity: 0.3 }}
                />
              </div>
              <span
                className="font-semibold tracking-[0.14em] uppercase text-[0.88rem]"
                style={{ fontFamily: "var(--font-ui)", color: "white" }}
              >
                Safe
                <span style={{ color: "var(--green)" }}>Path</span>
                <span
                  className="ml-2 tracking-[0.06em]"
                  style={{ color: "var(--text-muted)", fontWeight: 400 }}
                >
                  SmartLane
                </span>
              </span>
            </div>

            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--text-secondary)", maxWidth: 240 }}
            >
              A Smart City V2I ecosystem that saves lives through automated signal
              override, LoRa-based communication, and community cooperation.
            </p>

            {/* System status */}
            <div
              className="glass inline-flex items-center gap-2.5 px-3 py-2 self-start"
              style={{ borderColor: "rgba(0,255,102,0.2)" }}
            >
              <motion.div
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: "var(--green)" }}
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2.2, repeat: Infinity }}
              />
              <span
                className="text-label text-[10px]"
                style={{ color: "var(--green)", fontFamily: "var(--font-ui)" }}
              >
                SYSTEM ONLINE
              </span>
            </div>

            {/* Key stat */}
            <div
              className="p-4 rounded-lg flex flex-col gap-1"
              style={{
                background: "var(--cyan-glow)",
                border: "0.5px solid rgba(0,229,255,0.14)",
              }}
            >
              <span
                className="font-display text-2xl font-bold"
                style={{ fontFamily: "var(--font-display)", color: "var(--cyan)" }}
              >
                &lt;50ms
              </span>
              <span
                className="text-label text-[10px]"
                style={{ color: "var(--text-muted)", fontFamily: "var(--font-ui)" }}
              >
                END-TO-END SIGNAL LATENCY
              </span>
            </div>
          </motion.div>

          {/* Project components */}
          <motion.div
            variants={fadeUp}
            transition={{ delay: 0.08 }}
            className="flex flex-col gap-4"
          >
            <h5
              className="text-label text-[11px] tracking-[0.16em]"
              style={{ color: "var(--text-muted)", fontFamily: "var(--font-ui)" }}
            >
              PROJECT COMPONENTS
            </h5>
            <div className="flex flex-col gap-4">
              {PROJECT_COMPONENTS.map((item) => (
                <div key={item.name} className="flex flex-col gap-0.5">
                  <span
                    className="text-sm font-medium"
                    style={{
                      color: "var(--text-primary)",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {item.name}
                  </span>
                  <span
                    className="text-data text-[11px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            variants={fadeUp}
            transition={{ delay: 0.16 }}
            className="flex flex-col gap-4"
          >
            <h5
              className="text-label text-[11px] tracking-[0.16em]"
              style={{ color: "var(--text-muted)", fontFamily: "var(--font-ui)" }}
            >
              NAVIGATION
            </h5>
            <nav className="flex flex-col gap-3" aria-label="Footer navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm transition-colors duration-200 hover:text-white w-fit"
                  style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>

          {/* CTA column */}
          <motion.div
            variants={fadeUp}
            transition={{ delay: 0.24 }}
            className="flex flex-col gap-4"
          >
            <h5
              className="text-label text-[11px] tracking-[0.16em]"
              style={{ color: "var(--text-muted)", fontFamily: "var(--font-ui)" }}
            >
              GET INVOLVED
            </h5>
            <div className="flex flex-col gap-2">
              <MagneticLink href="#app">View Live Demo</MagneticLink>
              <MagneticLink href="#" external>
                Hardware Documentation
              </MagneticLink>
              <MagneticLink href="#" external>
                GitHub Repository
              </MagneticLink>
            </div>

            {/* Hardware spec callout */}
            <div
              className="mt-2 p-4 rounded-lg flex flex-col gap-2"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "0.5px solid var(--border)",
              }}
            >
              <span
                className="text-label text-[10px]"
                style={{ color: "var(--text-muted)", fontFamily: "var(--font-ui)" }}
              >
                HARDWARE STACK
              </span>
              {[
                { k: "MCU", v: "ESP32-WROOM", c: "var(--cyan)" },
                { k: "RF", v: "SX1276 LoRa", c: "var(--cyan)" },
                { k: "FREQ", v: "915 MHz ISM", c: "var(--green)" },
                { k: "RANGE", v: "Up to 3 km", c: "var(--green)" },
              ].map((row) => (
                <div key={row.k} className="flex items-center justify-between">
                  <span
                    className="text-data text-[10px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {row.k}
                  </span>
                  <span
                    className="text-data text-[10px] font-semibold"
                    style={{ color: row.c }}
                  >
                    {row.v}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Tech stack row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-12 pt-8 flex flex-col gap-4"
          style={{ borderTop: "0.5px solid var(--border-subtle)" }}
        >
          <span
            className="text-label text-[10px] tracking-[0.16em]"
            style={{ color: "var(--text-muted)", fontFamily: "var(--font-ui)" }}
          >
            BUILT WITH
          </span>
          <div className="flex flex-wrap gap-2">
            {TECH_STACK.map((tech) => (
              <TechBadge key={tech} label={tech} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Lower footer */}
      <div
        className="container-main py-6 flex flex-col md:flex-row items-center justify-between gap-4"
        style={{ borderTop: "0.5px solid var(--border)" }}
      >
        <p
          className="text-data text-xs text-center md:text-left"
          style={{ color: "var(--text-muted)" }}
        >
          © 2025 SafePath · The Lifeline Network. Engineered for Impact.
        </p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
          className="text-label text-[10px] tracking-[0.25em] text-center"
          style={{ fontFamily: "var(--font-ui)", color: "var(--text-muted)" }}
        >
          SMARTLANE · V2I · LORA · COMMUNITY · IMPACT
        </motion.p>
      </div>

      {/* Large background wordmark */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 select-none pointer-events-none overflow-hidden w-full text-center"
      >
        <span
          className="text-[clamp(4.5rem,14vw,11rem)] font-bold leading-none"
          style={{
            fontFamily: "var(--font-display)",
            color: "rgba(255,255,255,0.012)",
            whiteSpace: "nowrap",
          }}
        >
          SAFEPATH
        </span>
      </div>
    </footer>
  );
}