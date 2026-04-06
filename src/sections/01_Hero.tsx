"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/* ─────────────────────────────────────────────
   Animation variants (inline — no external dep)
   ───────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0, 0, 0.2, 1] } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ─────────────────────────────────────────────
   Perspective grid canvas
   ───────────────────────────────────────────── */
function GridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      /* Radial glow — red tint */
      const grad = ctx.createRadialGradient(
        canvas.width * 0.5, canvas.height * 0.58, 0,
        canvas.width * 0.5, canvas.height * 0.58, canvas.width * 0.65
      );
      grad.addColorStop(0, "rgba(230,57,70,0.07)");
      grad.addColorStop(0.45, "rgba(13,14,21,0)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const vx = canvas.width * 0.5;
      const vy = canvas.height * 0.60;
      const lineCount = 20;
      const spread = 2.6;

      ctx.save();

      /* Radial lines from vanishing point */
      for (let i = 0; i <= lineCount; i++) {
        const frac = i / lineCount;
        const x = vx + (frac - 0.5) * spread * canvas.width;
        const alpha = 0.025 + 0.04 * Math.sin(frac * Math.PI);
        ctx.beginPath();
        ctx.moveTo(vx, vy);
        ctx.lineTo(x, canvas.height * 1.05);
        ctx.strokeStyle = `rgba(0,229,255,${alpha})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }

      /* Horizontal grid lines moving toward viewer */
      const hCount = 12;
      for (let j = 0; j < hCount; j++) {
        const offset = ((j / hCount) + (t * 0.0007)) % 1;
        const yPos = vy + (canvas.height - vy) * offset;
        const perspective = offset;
        const lx = vx - (spread * canvas.width * 0.5) * perspective;
        const rx = vx + (spread * canvas.width * 0.5) * perspective;
        const alpha2 = 0.012 + 0.04 * perspective;
        ctx.beginPath();
        ctx.moveTo(lx, yPos);
        ctx.lineTo(rx, yPos);
        ctx.strokeStyle = `rgba(0,229,255,${alpha2})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      ctx.restore();
      t++;
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.88 }}
    />
  );
}

/* ─────────────────────────────────────────────
   Typewriter ticker
   ───────────────────────────────────────────── */
const TICKER_LINES = [
  { text: "> ALERT: NH-48 CORRIDOR — CRITICAL CONGESTION DETECTED", type: "red" },
  { text: "> AMBULANCE ETA WITHOUT OVERRIDE: 14.5 MIN", type: "red" },
  { text: "> SAFEPATH OVERRIDE SIGNAL: TRANSMITTING...", type: "cyan" },
  { text: "> LORA 915MHz — RANGE 3KM — LATENCY <50ms", type: "cyan" },
  { text: "> SMART INTERSECTION: SWITCHING LANE 1 → GREEN", type: "cyan" },
  { text: "> BOOM BARRIERS: DEPLOYED — CROSS-TRAFFIC HALTED", type: "amber" },
  { text: "> CIVILIAN ALERT: BROADCASTING TO 247 DRIVERS AHEAD", type: "amber" },
  { text: "> CORRIDOR CLEARED — ETA REVISED: 2.1 MIN ✓", type: "green" },
];

function DataTicker() {
  const [lineIdx, setLineIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    const line = TICKER_LINES[lineIdx];
    if (charIdx < line.text.length) {
      const t = setTimeout(() => {
        setDisplayed(line.text.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      }, 22);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setLineIdx((i) => (i + 1) % TICKER_LINES.length);
        setCharIdx(0);
        setDisplayed("");
      }, 1900);
      return () => clearTimeout(t);
    }
  }, [charIdx, lineIdx]);

  const colorMap: Record<string, string> = {
    red: "var(--red)",
    cyan: "var(--cyan)",
    amber: "var(--amber)",
    green: "var(--green)",
  };
  const color = colorMap[TICKER_LINES[lineIdx].type];

  return (
    <div
      className="text-data text-xs md:text-sm leading-relaxed min-h-[1.5em]"
      style={{ color, transition: "color 0.3s ease" }}
    >
      {displayed}
      <span
        className="ticker-cursor"
        style={{ background: color }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────
   Stat card
   ───────────────────────────────────────────── */
function StatCard({
  value,
  label,
  color,
  delay,
}: {
  value: string;
  label: string;
  color: string;
  delay: number;
}) {
  return (
    <motion.div
      variants={fadeUp}
      transition={{ delay }}
      className="glass flex flex-col gap-1.5 px-5 py-4 min-w-[130px]"
    >
      <span
        className="font-display text-2xl md:text-3xl font-bold leading-none"
        style={{ fontFamily: "var(--font-display)", color }}
      >
        {value}
      </span>
      <span
        className="text-label text-[10px] md:text-[11px]"
        style={{ color: "var(--text-muted)", fontFamily: "var(--font-ui)" }}
      >
        {label}
      </span>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   Main Hero
   ───────────────────────────────────────────── */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="mission"
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #000000 0%, #0D0E15 100%)",
      }}
    >
      {/* Animated grid canvas */}
      <GridBackground />

      {/* Top vignette */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-40 pointer-events-none z-10"
        style={{ background: "linear-gradient(to bottom, #000000, transparent)" }}
      />

      {/* Bottom vignette */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-52 pointer-events-none z-10"
        style={{ background: "linear-gradient(to top, #0D0E15, transparent)" }}
      />

      {/* Main content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-20 container-main flex flex-col items-center text-center pt-28 md:pt-36 pb-16"
      >
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="badge badge-cyan mb-8 md:mb-10"
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse-dot"
            style={{ background: "var(--cyan)" }}
          />
          V2I Smart City Ecosystem · ESP32 + LoRa · 2025
        </motion.div>

        {/* Hero headline */}
        <div
          className="overflow-visible"
          style={{ perspective: "900px" }}
        >
          <h1
            className="text-hero mb-0 leading-[0.92]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {["SECONDS", "COST"].map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: "110%", rotateX: -45 }}
                animate={{ opacity: 1, y: "0%", rotateX: 0 }}
                transition={{
                  duration: 0.78,
                  delay: 0.2 + i * 0.13,
                  ease: [0, 0, 0.2, 1],
                }}
                className="inline-block mr-4 md:mr-7"
                style={{ color: "var(--text-primary)", display: "inline-block" }}
              >
                {word}
              </motion.span>
            ))}
            <br />
            <motion.span
              initial={{ opacity: 0, y: "110%", rotateX: -45 }}
              animate={{ opacity: 1, y: "0%", rotateX: 0 }}
              transition={{ duration: 0.78, delay: 0.46, ease: [0, 0, 0.2, 1] }}
              className="inline-block"
              style={{ color: "var(--red)", display: "inline-block" }}
            >
              LIVES.
            </motion.span>
          </h1>
        </div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.68, ease: [0, 0, 0.2, 1] }}
          className="mt-6 md:mt-8 max-w-2xl text-base md:text-lg leading-relaxed"
          style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}
        >
          Bridging emergency transit and urban infrastructure using{" "}
          <span style={{ color: "var(--cyan)" }}>V2I technology</span>,
          LoRa-based signal override, and a{" "}
          <span style={{ color: "var(--green)" }}>community-powered</span> safety
          network — so every second counts.
        </motion.p>

        {/* Data ticker */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="glass mt-8 md:mt-10 px-5 py-3 w-full max-w-xl text-left"
          style={{ borderColor: "rgba(230,57,70,0.2)" }}
        >
          <DataTicker />
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.18 }}
          className="flex flex-col sm:flex-row items-center gap-4 mt-8 md:mt-10"
        >
          <a href="#solution" className="btn btn-primary">
            See How It Works
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a href="#iot" className="btn btn-ghost">
            View Technology
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="flex flex-wrap justify-center gap-3 mt-12 md:mt-16"
        >
          <StatCard value="14.5×" label="Faster Clearance" color="var(--green)" delay={0} />
          <StatCard value="<50ms" label="Signal Latency" color="var(--cyan)" delay={0.08} />
          <StatCard value="3 km" label="LoRa Alert Radius" color="var(--amber)" delay={0.16} />
          <StatCard value="0" label="Human Interventions" color="var(--text-primary)" delay={0.24} />
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span
          className="text-label text-[10px] tracking-[0.22em]"
          style={{ color: "var(--text-muted)", fontFamily: "var(--font-ui)" }}
        >
          SCROLL
        </span>
        <div
          className="w-px h-12 relative overflow-hidden"
          style={{ background: "rgba(255,255,255,0.08)" }}
        >
          <div
            className="absolute top-0 left-0 w-full animate-scroll-drop"
            style={{
              height: "50%",
              background: "linear-gradient(to bottom, transparent, var(--cyan))",
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}