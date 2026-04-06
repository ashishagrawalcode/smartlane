"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

/* ─────────────────────────────────────────────
   Animation variants
   ───────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0, 0, 0.2, 1] } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const viewportConfig = { once: true, margin: "-80px" } as const;

/* ─────────────────────────────────────────────
   Signal pulse rings
   ───────────────────────────────────────────── */
function SignalPulse({ color, delay = 0 }: { color: string; delay?: number }) {
  return (
    <div className="relative flex items-center justify-center w-10 h-10 flex-shrink-0">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{ border: `1px solid ${color}`, width: 24, height: 24 }}
          initial={{ scale: 0.5, opacity: 0.8 }}
          animate={{ scale: 3.2 + i * 0.5, opacity: 0 }}
          transition={{
            duration: 2.2,
            delay: delay + i * 0.55,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}
      <div
        className="w-3 h-3 rounded-full z-10 relative"
        style={{ background: color, boxShadow: `0 0 14px 4px ${color}80` }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────
   Data beam (transmission animation)
   ───────────────────────────────────────────── */
function TransmitBeam({ active, color = "var(--cyan)" }: { active: boolean; color?: string }) {
  return (
    <div className="relative flex items-center w-full h-4 overflow-visible flex-shrink-0">
      <div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px"
        style={{ background: `${color}20` }}
      />
      {[0.25, 0.5, 0.75].map((pos) => (
        <div
          key={pos}
          className="absolute top-1/2 -translate-y-1/2 text-[8px]"
          style={{ left: `${pos * 100}%`, color: `${color}40`, fontFamily: "var(--font-ui)" }}
        >
          ›
        </div>
      ))}
      {active && (
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 h-px rounded-full"
          style={{
            width: "35%",
            background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
            boxShadow: `0 0 6px 2px ${color}60`,
          }}
          animate={{ left: ["-40%", "140%"] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
        />
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Spec row — FIXED version
   Uses .spec-row + .spec-row-label + .spec-row-value
   from globals.css. This ensures:
   - Label can truncate if needed (flex: 1 1 auto)
   - Value NEVER clips (flex: 0 0 auto + white-space: nowrap)
   - Parent card must NOT have overflow:hidden
   ───────────────────────────────────────────── */
function SpecRow({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="spec-row">
      <span className="spec-row-label">{label}</span>
      <span className="spec-row-value" style={{ color }}>
        {value}
      </span>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Step card data
   ───────────────────────────────────────────── */
const STEPS = [
  {
    number: "01",
    title: "The Invisible Siren",
    subtitle: "Long-Range RF Trigger",
    badge: "ESP32 + LoRa 915MHz",
    color: "var(--cyan)",
    description:
      "The emergency vehicle carries a LoRa-based ESP32 transmitter. As it approaches an intersection, it silently broadcasts an encrypted override packet — up to 3 km in advance, with sub-50ms latency. No siren dependency. No human action required.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" aria-hidden="true">
        <circle cx="20" cy="20" r="7.5" stroke="var(--cyan)" strokeWidth="1.5" />
        <path d="M20 8V5M20 35v-3M8 20H5M35 20h-3" stroke="var(--cyan)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M13 13a9.95 9.95 0 0 1 14 0M27 27a9.95 9.95 0 0 1-14 0" stroke="var(--cyan)" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <circle cx="20" cy="20" r="2.5" fill="var(--cyan)" />
      </svg>
    ),
    specs: [
      { key: "RF RANGE",  val: "Up to 3 km" },
      { key: "LATENCY",   val: "< 50 ms" },
      { key: "PROTOCOL",  val: "LoRa 915 MHz" },
      { key: "MCU",       val: "ESP32 + LiPo" },
      { key: "FALLBACK",  val: "ESP-NOW (300m)" },
    ],
  },
  {
    number: "02",
    title: "Parting the Red Sea",
    subtitle: "Smart Intersection Override",
    badge: "GPIO · Servo · Signal",
    color: "var(--green)",
    description:
      "The LoRa gateway at the intersection receives the command and instantly: switches the approaching lane to green, drops boom barriers for cross-traffic, and clears the corridor — all in under 200ms. Zero manual input from traffic police or anyone else.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" aria-hidden="true">
        <rect x="5" y="12" width="30" height="18" rx="3" stroke="var(--green)" strokeWidth="1.5" />
        <circle cx="14" cy="21" r="4" stroke="var(--green)" strokeWidth="1.3" />
        <circle cx="26" cy="21" r="4" stroke="var(--green)" strokeWidth="1.3" />
        <circle cx="14" cy="21" r="1.5" fill="var(--green)" />
        <path d="M30 6v6M34 8h-8" stroke="var(--green)" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
    specs: [
      { key: "SWITCH TIME", val: "< 200 ms" },
      { key: "BARRIER",     val: "Servo Drop" },
      { key: "SIGNAL",      val: "GPIO Override" },
      { key: "POWER",       val: "12V Solar + UPS" },
      { key: "FALLBACK",    val: "Manual GPIO" },
    ],
  },
  {
    number: "03",
    title: "The Civilian Alert",
    subtitle: "Community Safety Network",
    badge: "SafePath PWA · Push API",
    color: "var(--amber)",
    description:
      "Simultaneously, SafePath broadcasts a full-screen, high-priority push notification to every driver on the route within 500m ahead — loudly ringing their phone with a distinct tone. One instruction: Clear the Left Lane. No panic. Coordinated reflex.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" aria-hidden="true">
        <rect x="13" y="4" width="14" height="32" rx="3" stroke="var(--amber)" strokeWidth="1.5" />
        <path d="M17 8h6M20 31v1" stroke="var(--amber)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M9 17s3-4.5 11-4.5S31 17 31 17" stroke="var(--amber)" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M5 13s5-8 15-8 15 8 15 8" stroke="var(--amber)" strokeWidth="1.1" strokeLinecap="round" opacity="0.4" />
      </svg>
    ),
    specs: [
      { key: "ALERT TYPE",  val: "Full-Screen" },
      { key: "RADIUS",      val: "500 m ahead" },
      { key: "PLATFORM",    val: "PWA + Native" },
      { key: "TRIGGER",     val: "Automated" },
      { key: "LATENCY",     val: "< 300 ms" },
    ],
  },
];

/* ─────────────────────────────────────────────
   Step card
   IMPORTANT: No overflow:hidden on the card wrapper —
   that was causing spec-row values to be clipped.
   ───────────────────────────────────────────── */
function StepCard({ step, index }: { step: (typeof STEPS)[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 52 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.78, delay: index * 0.14, ease: [0, 0, 0.2, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      /*
        BUG FIX: removed overflow:hidden / overflow:visible from here.
        The .glass-strong class does NOT set overflow, so values render fully.
        The large number watermark uses position:absolute with pointer-events:none
        and will visually overflow — that is intentional and harmless.
      */
      className="glass-strong p-6 md:p-8 flex flex-col gap-5 relative transition-all duration-300"
      style={{
        borderColor: hovered ? `${step.color}40` : undefined,
        boxShadow: hovered
          ? `0 20px 60px rgba(0,0,0,0.4), 0 0 0 0.5px ${step.color}30`
          : undefined,
      }}
    >
      {/* Number watermark — intentionally overflows card bounds */}
      <div
        aria-hidden="true"
        className="absolute -top-6 -right-2 text-9xl font-bold select-none pointer-events-none transition-opacity duration-300"
        style={{
          fontFamily: "var(--font-display)",
          color: step.color,
          opacity: hovered ? 0.07 : 0.03,
          lineHeight: 1,
          zIndex: 0,
        }}
      >
        {step.number}
      </div>

      {/* Header row */}
      <div className="relative z-10 flex items-start justify-between gap-3">
        <div className="flex items-start gap-4 min-w-0">
          <div
            className="p-3 rounded-lg flex-shrink-0"
            style={{
              background: `${step.color}12`,
              border: `0.5px solid ${step.color}28`,
            }}
          >
            {step.icon}
          </div>
          <div className="flex flex-col gap-1 min-w-0">
            <div
              className="badge"
              style={{
                background: `${step.color}12`,
                color: step.color,
                border: `0.5px solid ${step.color}28`,
                fontSize: "0.68rem",
                padding: "3px 10px",
              }}
            >
              {step.badge}
            </div>
            <h3
              className="text-headline text-lg md:text-xl font-semibold"
              style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
            >
              {step.title}
            </h3>
            <p
              className="text-label text-[11px]"
              style={{ color: step.color, fontFamily: "var(--font-ui)" }}
            >
              {step.subtitle}
            </p>
          </div>
        </div>
        <SignalPulse color={step.color} delay={index * 0.35} />
      </div>

      {/* Description */}
      <p
        className="relative z-10 text-sm md:text-base leading-relaxed"
        style={{ color: "var(--text-secondary)" }}
      >
        {step.description}
      </p>

      {/* Specs — full width, no overflow clip on parent */}
      <div className="relative z-10 flex flex-col w-full">
        {step.specs.map((s) => (
          <SpecRow key={s.key} label={s.key} value={s.val} color={step.color} />
        ))}
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   V2I Flow diagram
   ───────────────────────────────────────────── */
function FlowDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const nodes = [
    { label: "AMBULANCE", sub: "ESP32 + LoRa TX", icon: "🚑", color: "var(--cyan)" },
    { label: "RF SIGNAL",  sub: "LoRa 915 MHz",   icon: "📡", color: "var(--cyan)" },
    { label: "GATEWAY",    sub: "LoRa RX Node",    icon: "🔗", color: "var(--green)" },
    { label: "SIGNAL",     sub: "Smart Intersection", icon: "🚦", color: "var(--green)" },
    { label: "APP ALERT",  sub: "Civilian Network", icon: "📱", color: "var(--amber)" },
  ];

  const beamColors = ["var(--cyan)", "var(--cyan)", "var(--green)", "var(--amber)"];

  return (
    <div ref={ref} className="glass p-6 md:p-8">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-3 mb-7">
        <div className="badge badge-cyan">V2I System Flow</div>
        <div className="h-px flex-1 min-w-[40px]" style={{ background: "var(--border)" }} />
        <span className="text-data text-xs" style={{ color: "var(--text-muted)" }}>
          End-to-end communication chain · &lt; 50ms
        </span>
      </div>

      {/* Nodes + beams */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2 md:gap-0">
        {nodes.map((node, i) => (
          <div
            key={node.label}
            className="flex flex-col md:flex-row items-center flex-1 gap-1 md:gap-0"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.75 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.15, duration: 0.5, ease: [0, 0, 0.2, 1] }}
              className="flow-node w-full md:w-auto"
              style={{
                background: `${node.color}0D`,
                border: `0.5px solid ${node.color}22`,
              }}
            >
              <span className="text-xl mb-1">{node.icon}</span>
              <span
                className="text-label text-[10px] font-semibold"
                style={{ color: node.color, fontFamily: "var(--font-ui)" }}
              >
                {node.label}
              </span>
              <span className="text-data text-[10px] mt-0.5" style={{ color: "var(--text-muted)" }}>
                {node.sub}
              </span>
            </motion.div>

            {i < nodes.length - 1 && (
              <div className="flex-1 w-full md:w-auto min-w-[32px] px-1">
                <TransmitBeam active={inView} color={beamColors[i]} />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Latency comparison bars */}
      <div className="mt-7 pt-5" style={{ borderTop: "0.5px solid var(--border)" }}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-label text-[10px]" style={{ color: "var(--text-muted)", fontFamily: "var(--font-ui)" }}>
            END-TO-END LATENCY — SAFEPATH vs MANUAL
          </span>
          <div className="flex items-center gap-4">
            <span className="text-data text-xs" style={{ color: "var(--green)" }}>SafePath: &lt; 50ms</span>
            <span className="text-data text-xs" style={{ color: "var(--red)" }}>Manual: avg 14.5 min</span>
          </div>
        </div>

        {/* SafePath bar */}
        <div className="flex items-center gap-3 mb-2">
          <span className="text-data text-[10px] w-20 flex-shrink-0" style={{ color: "var(--green)" }}>SAFEPATH</span>
          <div className="relative flex-1 h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
            <motion.div
              className="absolute top-0 left-0 h-full rounded-full"
              style={{ background: "linear-gradient(90deg, var(--cyan), var(--green))" }}
              initial={{ width: 0 }}
              animate={inView ? { width: "3.5%" } : {}}
              transition={{ duration: 1.4, delay: 1.0, ease: "easeOut" }}
            />
          </div>
          <span className="text-data text-[10px] w-12 text-right flex-shrink-0" style={{ color: "var(--green)" }}>&lt;50ms</span>
        </div>

        {/* Manual bar */}
        <div className="flex items-center gap-3">
          <span className="text-data text-[10px] w-20 flex-shrink-0" style={{ color: "var(--red)" }}>MANUAL</span>
          <div className="relative flex-1 h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
            <motion.div
              className="absolute top-0 left-0 h-full rounded-full"
              style={{ background: "linear-gradient(90deg, var(--amber), var(--red))" }}
              initial={{ width: 0 }}
              animate={inView ? { width: "100%" } : {}}
              transition={{ duration: 2.2, delay: 1.2, ease: "easeOut" }}
            />
          </div>
          <span className="text-data text-[10px] w-12 text-right flex-shrink-0" style={{ color: "var(--red)" }}>14.5m</span>
        </div>
      </div>

      {/* Hardware callout row */}
      <div
        className="mt-5 pt-4 grid grid-cols-2 md:grid-cols-4 gap-3"
        style={{ borderTop: "0.5px solid var(--border-subtle)" }}
      >
        {[
          { label: "MCU",       value: "ESP32-WROOM",  color: "var(--cyan)" },
          { label: "RF MODULE", value: "SX1276 LoRa",  color: "var(--cyan)" },
          { label: "FREQUENCY", value: "915 MHz ISM",  color: "var(--green)" },
          { label: "PROTOCOL",  value: "LoRa + ESP-NOW", color: "var(--amber)" },
        ].map((item) => (
          <div key={item.label} className="flex flex-col gap-0.5">
            <span className="text-label text-[10px]" style={{ color: "var(--text-muted)", fontFamily: "var(--font-ui)" }}>
              {item.label}
            </span>
            <span className="text-data text-xs font-semibold" style={{ color: item.color }}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main SparkIoT section
   ───────────────────────────────────────────── */
export default function SparkIoT() {
  return (
    <section
      id="solution"
      className="relative section-padding overflow-hidden"
      style={{ background: "var(--void)" }}
    >
      {/* Cyan accent glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[480px] h-[480px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0,229,255,0.055) 0%, transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
      />

      <div className="container-main relative z-10">
        {/* Section header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="flex flex-col items-center text-center mb-16 md:mb-20"
        >
          <motion.div variants={fadeUp} className="badge badge-cyan mb-6">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse-dot" style={{ background: "var(--cyan)" }} />
            The Technology
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-display"
            style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
          >
            How SafePath
            <br />
            <span style={{ color: "var(--cyan)" }}>Works</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            A dual-layered ecosystem — automated hardware for infrastructure, paired with
            a community-driven digital platform. Three steps.{" "}
            <span style={{ color: "var(--text-primary)" }}>Zero human intervention.</span>
          </motion.p>
        </motion.div>

        {/* Step cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {STEPS.map((step, i) => (
            <StepCard key={step.number} step={step} index={i} />
          ))}
        </div>

        {/* Flow diagram */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={fadeUp}
        >
          <FlowDiagram />
        </motion.div>
      </div>
    </section>
  );
}