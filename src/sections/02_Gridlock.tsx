"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

/* ─────────────────────────────────────────────
   Animation variants
   ───────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0, 0, 0.2, 1] } },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -36 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.75, ease: [0, 0, 0.2, 1] } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const viewportConfig = { once: true, margin: "-80px" } as const;

/* ─────────────────────────────────────────────
   Tail-light lane — SSR safe + no styled-jsx
   
   BUG FIX: Previous version used <style jsx> which
   requires the 'styled-jsx' package. Replaced with
   inline style.animation string that references the
   @keyframes car-slide-rtl defined in globals.css.
   ───────────────────────────────────────────── */
interface CarData {
  width: number;
  opacity: number;
  duration: number;
  delay: number;
}

function TailLightLane({ count = 6, baseDelay = 0 }: { count?: number; baseDelay?: number }) {
  const [cars, setCars] = useState<CarData[]>([]);

  useEffect(() => {
    const generated: CarData[] = Array.from({ length: count }).map((_, i) => ({
      width: 64 + Math.random() * 110,
      opacity: 0.28 + Math.random() * 0.5,
      duration: 3.4 + i * 0.45 + Math.random() * 0.8,
      delay: baseDelay + i * 0.3 + Math.random() * 0.25,
    }));
    setCars(generated);
  }, [count, baseDelay]);

  /* Render nothing visible during SSR to avoid hydration mismatch */
  if (cars.length === 0) {
    return (
      <div
        className="flex flex-col gap-3 w-full overflow-hidden"
        style={{ minHeight: `${count * 18}px` }}
      />
    );
  }

  return (
    <div className="relative flex flex-col gap-3 w-full overflow-hidden">
      {cars.map((car, i) => (
        <div
          key={i}
          className="relative flex-shrink-0"
          style={{
            height: 6,
            width: car.width,
            opacity: car.opacity,
            /*
              Uses @keyframes car-slide-rtl from globals.css.
              No styled-jsx needed — it's a standard CSS animation
              string referencing a globally defined keyframe.
            */
            animation: `car-slide-rtl ${car.duration}s ${car.delay}s linear infinite`,
          }}
        >
          {/* Tail-light glow */}
          <div
            className="absolute right-0 top-0 h-full w-7 rounded-full"
            style={{
              background: "var(--red)",
              boxShadow: "0 0 14px 4px rgba(230,57,70,0.65), 0 0 32px 8px rgba(230,57,70,0.2)",
            }}
          />
          {/* Car body */}
          <div
            className="absolute right-6 top-0 h-full rounded-full"
            style={{
              width: Math.max(car.width - 24, 20),
              background: "rgba(255,255,255,0.05)",
            }}
          />
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Alert data card
   ───────────────────────────────────────────── */
function AlertCard({
  label,
  value,
  color,
  sub,
  delay = 0,
}: {
  label: string;
  value: string;
  color: string;
  sub?: string;
  delay?: number;
}) {
  return (
    <motion.div
      variants={fadeUp}
      transition={{ delay }}
      className="glass-strong p-4 flex flex-col gap-1.5"
    >
      <span
        className="text-label text-[10px]"
        style={{ color: "var(--text-muted)", fontFamily: "var(--font-ui)" }}
      >
        {label}
      </span>
      <span
        className="font-display text-xl md:text-2xl font-bold"
        style={{ fontFamily: "var(--font-display)", color }}
      >
        {value}
      </span>
      {sub && (
        <span className="text-data text-[11px]" style={{ color: "var(--text-secondary)" }}>
          {sub}
        </span>
      )}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   Survival probability bar
   ───────────────────────────────────────────── */
function SurvivalBar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span
          className="text-label text-[10px]"
          style={{ color: "var(--text-muted)", fontFamily: "var(--font-ui)" }}
        >
          PATIENT SURVIVAL PROBABILITY
        </span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-data text-xs animate-pulse-dot"
          style={{ color: "var(--red)" }}
        >
          CRITICAL
        </motion.span>
      </div>

      <div className="survival-bar-track">
        <motion.div
          className="survival-bar-fill"
          initial={{ width: "84%" }}
          animate={inView ? { width: "19%" } : {}}
          transition={{ duration: 3.8, delay: 0.7, ease: [0.4, 0, 1, 1] }}
        />
      </div>

      <div className="flex items-center justify-between">
        <span className="text-data text-[11px]" style={{ color: "var(--text-muted)" }}>
          0%
        </span>
        <span className="text-data text-[11px]" style={{ color: "var(--text-secondary)" }}>
          Every minute matters
        </span>
        <span className="text-data text-[11px]" style={{ color: "var(--text-muted)" }}>
          100%
        </span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main Gridlock section
   ───────────────────────────────────────────── */
export default function Gridlock() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const ambientOpacity = useTransform(
    scrollYProgress,
    [0, 0.25, 0.75, 1],
    [0, 0.7, 0.7, 0]
  );
  const contentY = useTransform(scrollYProgress, [0.1, 0.45], ["40px", "0px"]);

  return (
    <section
      ref={sectionRef}
      id="gridlock"
      className="relative overflow-hidden section-padding"
      style={{ background: "var(--asphalt)" }}
    >
      {/* Red ambient glow on scroll */}
      <motion.div
        style={{ opacity: ambientOpacity }}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 55% at 50% 38%, rgba(230,57,70,0.13) 0%, transparent 70%)",
          }}
        />
      </motion.div>

      <div className="container-main relative z-10">
        {/* Section header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="flex flex-col items-center text-center mb-16 md:mb-24"
        >
          <motion.div variants={fadeUp} className="badge badge-red mb-6">
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse-dot"
              style={{ background: "var(--red)" }}
            />
            The Problem
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-display"
            style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
          >
            The Gridlock
            <br />
            <span style={{ color: "var(--red)" }}>Crisis</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            Every day, critical &ldquo;golden hour&rdquo; minutes are lost because
            emergency vehicles get trapped in gridlock. The current system relies entirely
            on drivers hearing the siren at the last second — and{" "}
            <span style={{ color: "var(--text-primary)" }}>panicking</span>.
          </motion.p>
        </motion.div>

        {/* Two-column layout */}
        <motion.div
          style={{ y: contentY }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start"
        >
          {/* LEFT — Visual traffic jam */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeLeft}
            className="glass-strong p-6 md:p-8 relative"
          >
            {/* Road header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="badge badge-red">
                <span
                  className="w-1 h-1 rounded-full animate-pulse-dot"
                  style={{ background: "var(--red)" }}
                />
                NH-48 — LIVE
              </div>
              <span className="text-data text-xs" style={{ color: "var(--text-muted)" }}>
                Kapriwas Bypass, Gurugram
              </span>
            </div>

            {/* Lane visualisation */}
            <div className="flex flex-col gap-5">
              {[
                { label: "LANE 01", cars: 6, delay: 0 },
                { label: "LANE 02", cars: 5, delay: 0.25 },
                { label: "LANE 03", cars: 4, delay: 0.5 },
              ].map(({ label, cars, delay }) => (
                <div key={label} className="flex items-center gap-4">
                  <span
                    className="text-label text-[10px] w-20 shrink-0"
                    style={{ fontFamily: "var(--font-ui)", color: "var(--text-muted)" }}
                  >
                    {label}
                  </span>
                  <div className="flex-1 overflow-hidden" style={{ minHeight: 6 }}>
                    <TailLightLane count={cars} baseDelay={delay} />
                  </div>
                </div>
              ))}

              {/* Emergency lane — blocked */}
              <div className="flex items-center gap-4">
                <span
                  className="text-label text-[10px] w-20 shrink-0"
                  style={{ fontFamily: "var(--font-ui)", color: "var(--red)" }}
                >
                  EMERGENCY
                </span>
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ opacity: [1, 0.25, 1] }}
                    transition={{ duration: 0.75, repeat: Infinity }}
                    className="h-1.5 w-10 rounded-full"
                    style={{
                      background: "var(--red)",
                      boxShadow: "0 0 14px rgba(230,57,70,0.9)",
                    }}
                  />
                  <span className="text-data text-[10px]" style={{ color: "var(--red)" }}>
                    ▐ BLOCKED — CANNOT PROCEED
                  </span>
                </div>
              </div>
            </div>

            {/* Divider + survival bar */}
            <div
              className="mt-6 pt-5"
              style={{ borderTop: "0.5px solid var(--border)" }}
            >
              <SurvivalBar />
            </div>

            {/* Siren note */}
            <div
              className="mt-4 p-3 rounded-lg"
              style={{
                background: "var(--red-dim)",
                border: "0.5px solid rgba(230,57,70,0.2)",
              }}
            >
              <span className="text-data text-[11px]" style={{ color: "var(--red)" }}>
                ⚠ Siren audible range: ~30 m · Drivers have &lt;2 sec reaction window
              </span>
            </div>
          </motion.div>

          {/* RIGHT — Data cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="flex flex-col gap-4"
          >
            <AlertCard
              label="AVG CLEARANCE TIME — CURRENT SYSTEM"
              value="14.5 MIN"
              color="var(--red)"
              sub="> Clinical critical threshold: 8 minutes (Golden Hour)"
              delay={0}
            />
            <AlertCard
              label="SIGNAL RESPONSE — MANUAL OVERRIDE"
              value="∞"
              color="var(--amber)"
              sub="Depends entirely on traffic police availability and awareness"
              delay={0.08}
            />
            <AlertCard
              label="DRIVER REACTION RANGE — AUDIO SIREN"
              value="~30 m"
              color="var(--amber)"
              sub="By the time drivers hear the siren, the ambulance is already there"
              delay={0.16}
            />
            <AlertCard
              label="SECONDARY ACCIDENTS FROM PANIC BRAKING"
              value="↑ 38%"
              color="var(--red)"
              sub="Last-second encounters cause rear-end collisions and pedestrian risk"
              delay={0.24}
            />

            {/* Quote card */}
            <motion.div
              variants={fadeUp}
              transition={{ delay: 0.32 }}
              className="glass p-5 relative"
              style={{ borderLeft: "2px solid var(--red)" }}
            >
              <div
                aria-hidden="true"
                className="absolute -top-6 -left-2 text-9xl font-bold select-none pointer-events-none"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--red)",
                  opacity: 0.05,
                  lineHeight: 1,
                }}
              >
                &#8220;
              </div>
              <p
                className="text-sm md:text-base leading-relaxed relative z-10"
                style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}
              >
                The system is fundamentally broken. It relies entirely on drivers hearing
                the siren at the last possible second — and{" "}
                <span style={{ color: "var(--text-primary)" }}>
                  panicking to make way.
                </span>{" "}
                We are losing lives simply because of traffic mismanagement.
              </p>
              <div className="mt-3 flex items-center gap-2">
                <div className="w-5 h-px" style={{ background: "var(--red)" }} />
                <span
                  className="text-label text-[10px]"
                  style={{ color: "var(--red)", fontFamily: "var(--font-ui)" }}
                >
                  SAFEPATH TEAM — FIELD ANALYSIS · GURUGRAM
                </span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Transition CTA */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={fadeUp}
          className="flex flex-col items-center mt-20 md:mt-28 gap-4"
        >
          <span
            className="text-label text-[11px] tracking-[0.22em]"
            style={{ color: "var(--text-muted)", fontFamily: "var(--font-ui)" }}
          >
            THERE IS A BETTER WAY
          </span>
          <div
            className="w-px h-14"
            style={{ background: "linear-gradient(to bottom, var(--red), var(--cyan))" }}
          />
          <a href="#solution" className="btn btn-outline-cyan">
            See the Solution
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M7 2v10M3 8l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}