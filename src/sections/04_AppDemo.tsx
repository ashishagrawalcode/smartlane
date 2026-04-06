"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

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
   Map dot
   ───────────────────────────────────────────── */
function MapDot({
  x,
  y,
  color,
  pulse,
  label,
}: {
  x: string;
  y: string;
  color: string;
  pulse?: boolean;
  label?: string;
}) {
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      {pulse && (
        <motion.div
          className="absolute rounded-full"
          style={{
            inset: "-6px",
            background: color,
            opacity: 0.18,
          }}
          animate={{ scale: [1, 2.8], opacity: [0.28, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
        />
      )}
      <div
        className="w-2.5 h-2.5 rounded-full"
        style={{ background: color, boxShadow: `0 0 10px 3px ${color}70` }}
      />
      {label && (
        <span
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[9px] whitespace-nowrap"
          style={{ color, fontFamily: "var(--font-ui)", fontWeight: 600 }}
        >
          {label}
        </span>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Phone mockup with auto-playing alert sequence
   ───────────────────────────────────────────── */
function PhoneMockup() {
  const [phase, setPhase] = useState<"idle" | "alert" | "cleared">("idle");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView) return;
    const t1 = setTimeout(() => setPhase("alert"), 1600);
    const t2 = setTimeout(() => setPhase("cleared"), 5200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [inView]);

  const isAlert = phase === "alert";
  const isCleared = phase === "cleared";

  return (
    <div ref={ref} className="relative flex justify-center items-center">
      {/* Phone glow */}
      <AnimatePresence>
        {isAlert && !isCleared && (
          <motion.div
            key="red-glow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-hidden="true"
            className="absolute inset-0 rounded-[3.5rem] pointer-events-none"
            style={{
              boxShadow:
                "0 0 90px 24px rgba(230,57,70,0.28), 0 0 180px 50px rgba(230,57,70,0.1)",
            }}
          />
        )}
        {isCleared && (
          <motion.div
            key="green-glow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            aria-hidden="true"
            className="absolute inset-0 rounded-[3.5rem] pointer-events-none"
            style={{
              boxShadow: "0 0 80px 20px rgba(0,255,102,0.18)",
            }}
          />
        )}
      </AnimatePresence>

      {/* Float wrapper */}
      <div className="animate-float relative">
        {/* Phone shell */}
        <div
          className="relative w-64 md:w-72"
          style={{
            background: "#080910",
            borderRadius: "2.8rem",
            border: "1px solid rgba(255,255,255,0.12)",
            boxShadow:
              "0 48px 90px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.08), inset 0 -1px 0 rgba(0,0,0,0.5)",
            padding: "14px 14px 20px",
          }}
        >
          {/* Dynamic island / notch */}
          <div className="flex justify-center mb-2">
            <div
              className="w-28 h-5 rounded-full"
              style={{ background: "#000" }}
            />
          </div>

          {/* Screen */}
          <div
            className="relative overflow-hidden"
            style={{
              borderRadius: "2rem",
              background: "#0D0E15",
              minHeight: 500,
            }}
          >
            {/* Status bar */}
            <div className="flex items-center justify-between px-4 py-2.5">
              <span
                className="text-data text-[10px]"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                9:41
              </span>
              <div className="flex items-center gap-1.5">
                {/* Signal bars */}
                <div className="flex items-end gap-0.5">
                  {[3, 5, 7, 9].map((h, i) => (
                    <div
                      key={i}
                      className="w-1 rounded-sm"
                      style={{
                        height: h,
                        background:
                          i < 3
                            ? "rgba(255,255,255,0.8)"
                            : "rgba(255,255,255,0.25)",
                      }}
                    />
                  ))}
                </div>
                {/* Battery */}
                <div
                  className="w-4 h-2 rounded-sm border flex items-center px-0.5"
                  style={{ borderColor: "rgba(255,255,255,0.4)" }}
                >
                  <div
                    className="h-1 w-2.5 rounded-sm"
                    style={{ background: "var(--green)" }}
                  />
                </div>
              </div>
            </div>

            {/* App header */}
            <div
              className="flex items-center justify-between px-4 pb-3"
              style={{ borderBottom: "0.5px solid rgba(255,255,255,0.06)" }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-1.5 h-1.5 rounded-full animate-pulse-dot"
                  style={{ background: "var(--green)" }}
                />
                <span
                  className="text-label text-[11px] tracking-widest"
                  style={{ fontFamily: "var(--font-ui)", color: "white" }}
                >
                  SAFE
                  <span style={{ color: "var(--green)" }}>PATH</span>
                </span>
              </div>
              <div
                className="badge badge-green"
                style={{ fontSize: 9, padding: "2px 6px" }}
              >
                LIVE
              </div>
            </div>

            {/* Map area */}
            <div
              className="relative mx-3 mt-3 rounded-xl overflow-hidden"
              style={{ height: 210, background: "#070b14" }}
            >
              {/* Grid */}
              <svg
                aria-hidden="true"
                className="absolute inset-0 w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                {[20, 40, 60, 80].map((p) => (
                  <line
                    key={`h${p}`}
                    x1="0"
                    y1={`${p}%`}
                    x2="100%"
                    y2={`${p}%`}
                    stroke="#00E5FF"
                    strokeWidth="0.25"
                    opacity="0.15"
                  />
                ))}
                {[20, 40, 60, 80].map((p) => (
                  <line
                    key={`v${p}`}
                    x1={`${p}%`}
                    y1="0"
                    x2={`${p}%`}
                    y2="100%"
                    stroke="#00E5FF"
                    strokeWidth="0.25"
                    opacity="0.15"
                  />
                ))}

                {/* Roads */}
                {/* Vertical main road */}
                <line
                  x1="50%"
                  y1="0"
                  x2="50%"
                  y2="100%"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="9"
                />
                {/* Horizontal road */}
                <line
                  x1="0"
                  y1="55%"
                  x2="100%"
                  y2="55%"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="9"
                />
                {/* Emergency corridor highlight */}
                <line
                  x1="50%"
                  y1="55%"
                  x2="50%"
                  y2="100%"
                  stroke={
                    isCleared
                      ? "var(--green)"
                      : isAlert
                      ? "var(--red)"
                      : "rgba(255,255,255,0.04)"
                  }
                  strokeWidth="3"
                  style={{ transition: "stroke 0.6s ease" }}
                />
              </svg>

              {/* Hazard dots */}
              <MapDot x="20%" y="28%" color="var(--amber)" label="HAZARD" />
              <MapDot x="71%" y="38%" color="var(--amber)" />
              <MapDot x="34%" y="65%" color="rgba(0,229,255,0.9)" />
              <MapDot
                x="47%"
                y="52%"
                color={isCleared ? "var(--green)" : "var(--amber)"}
                pulse
                label="SIGNAL"
              />

              {/* Ambulance marker */}
              <motion.div
                className="absolute"
                style={{ left: "46%", top: isCleared ? "10%" : "84%" }}
                animate={{
                  top: isCleared ? "10%" : ["84%", "78%", "72%", "66%"],
                }}
                transition={{
                  duration: isCleared ? 1.8 : 9,
                  ease: isCleared ? [0.34, 1.12, 0.64, 1] : "linear",
                }}
              >
                <div
                  className="w-5 h-5 rounded flex items-center justify-center text-[9px] font-bold"
                  style={{
                    background: isCleared ? "var(--green)" : "var(--red)",
                    color: "white",
                    fontFamily: "var(--font-ui)",
                    boxShadow: isCleared
                      ? "0 0 10px var(--green)"
                      : "0 0 10px var(--red)",
                    transition: "background 0.5s ease, box-shadow 0.5s ease",
                  }}
                >
                  +
                </div>
              </motion.div>

              {/* Map label */}
              <div className="absolute bottom-2 left-3">
                <span
                  className="text-data text-[9px]"
                  style={{ color: "rgba(255,255,255,0.3)" }}
                >
                  NH-48 · Kapriwas Sector
                </span>
              </div>
            </div>

            {/* Alert card area */}
            <div className="px-3 mt-3">
              <AnimatePresence mode="wait">
                {phase === "idle" && (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="glass p-3 rounded-xl"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <div
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: "var(--green)" }}
                      />
                      <span
                        className="text-label text-[10px]"
                        style={{ color: "var(--green)", fontFamily: "var(--font-ui)" }}
                      >
                        ALL CLEAR
                      </span>
                    </div>
                    <span
                      className="text-data text-[11px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Monitoring NH-48 corridor...
                    </span>
                  </motion.div>
                )}

                {phase === "alert" && (
                  <motion.div
                    key="alert"
                    initial={{ opacity: 0, scale: 0.92, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, ease: [0, 0, 0.2, 1] }}
                    className="rounded-xl p-3 animate-alert-flash"
                    style={{
                      border: "1px solid rgba(230,57,70,0.5)",
                    }}
                  >
                    <div className="flex items-start gap-2.5">
                      <motion.div
                        animate={{ opacity: [1, 0.3, 1] }}
                        transition={{ duration: 0.6, repeat: Infinity }}
                        className="mt-0.5 w-2 h-2 rounded-full flex-shrink-0"
                        style={{ background: "var(--red)" }}
                      />
                      <div>
                        <p
                          className="text-data text-[11px] font-bold leading-tight"
                          style={{ color: "var(--red)" }}
                        >
                          AMBULANCE APPROACHING
                        </p>
                        <p
                          className="text-data text-[10px] mt-1"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          Clear the left lane immediately
                        </p>
                        <p
                          className="text-data text-[10px] mt-0.5"
                          style={{ color: "var(--text-muted)" }}
                        >
                          ETA: ~45 sec · NH-48 North
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {phase === "cleared" && (
                  <motion.div
                    key="cleared"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, ease: [0, 0, 0.2, 1] }}
                    className="rounded-xl p-3"
                    style={{
                      background: "rgba(0,255,102,0.07)",
                      border: "0.5px solid rgba(0,255,102,0.3)",
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ background: "var(--green)" }}
                      />
                      <div>
                        <p
                          className="text-data text-[11px] font-bold"
                          style={{ color: "var(--green)" }}
                        >
                          CORRIDOR CLEARED ✓
                        </p>
                        <p
                          className="text-data text-[10px] mt-0.5"
                          style={{ color: "var(--text-muted)" }}
                        >
                          SafePath: ETA 2.1 min · +1 Safety Badge
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom nav bar */}
            <div
              className="absolute bottom-0 left-0 right-0 flex items-center justify-around px-4 py-3"
              style={{ borderTop: "0.5px solid rgba(255,255,255,0.06)" }}
            >
              {[
                { icon: "⬡", label: "Map", active: true },
                { icon: "⚠", label: "Alerts", active: false },
                { icon: "★", label: "Badges", active: false },
                { icon: "⊙", label: "Profile", active: false },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center gap-0.5">
                  <span
                    className="text-sm"
                    style={{
                      color: item.active ? "var(--green)" : "rgba(255,255,255,0.25)",
                    }}
                  >
                    {item.icon}
                  </span>
                  <span
                    className="text-data text-[9px]"
                    style={{
                      color: item.active ? "var(--green)" : "rgba(255,255,255,0.2)",
                    }}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Feature card
   ───────────────────────────────────────────── */
function FeatureCard({
  icon,
  title,
  desc,
  color,
  badge,
  delay = 0,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  color: string;
  badge: string;
  delay?: number;
}) {
  return (
    <motion.div
      variants={fadeUp}
      transition={{ delay }}
      className="glass card-hover p-5 md:p-6 flex flex-col gap-3"
      style={{ borderColor: `${color}18` }}
    >
      <div className="flex items-center justify-between">
        <div
          className="p-2 rounded-lg"
          style={{
            background: `${color}10`,
            border: `0.5px solid ${color}22`,
          }}
        >
          {icon}
        </div>
        <div
          className="badge text-[10px]"
          style={{
            background: `${color}10`,
            color,
            border: `0.5px solid ${color}28`,
            padding: "3px 8px",
          }}
        >
          {badge}
        </div>
      </div>
      <h4
        className="text-base font-semibold"
        style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
      >
        {title}
      </h4>
      <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
        {desc}
      </p>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   Feature data
   ───────────────────────────────────────────── */
const FEATURES = [
  {
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5" aria-hidden="true">
        <circle cx="10" cy="10" r="7" stroke="var(--cyan)" strokeWidth="1.3" />
        <path d="M10 6v4l2.5 2" stroke="var(--cyan)" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
    title: "Crowdsourced Hazard Intelligence",
    desc:
      "Users report accidents, potholes, and roadblocks in real-time — building a live, community-maintained safety map updated every second.",
    color: "var(--cyan)",
    badge: "Live Map",
  },
  {
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5" aria-hidden="true">
        <path
          d="M10 2l2.4 5 5.6.8-4 3.9.9 5.5L10 14.5l-4.9 2.7.9-5.5L2 7.8l5.6-.8L10 2z"
          stroke="var(--amber)"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Gamified Civic Duty",
    desc:
      "Safety Badges and reputation points reward drivers who verify hazards, report incidents, or successfully clear paths for emergency vehicles.",
    color: "var(--amber)",
    badge: "Reputation",
  },
  {
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5" aria-hidden="true">
        <rect x="3" y="3" width="6" height="6" rx="1.5" stroke="var(--green)" strokeWidth="1.3" />
        <rect x="11" y="3" width="6" height="6" rx="1.5" stroke="var(--green)" strokeWidth="1.3" />
        <rect x="3" y="11" width="6" height="6" rx="1.5" stroke="var(--green)" strokeWidth="1.3" />
        <path d="M11 14h6M14 11v6" stroke="var(--green)" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
    title: "Hyper-Local Safety Network",
    desc:
      "Alerts are geofenced to only the drivers who need them — 500m ahead on the emergency route. No notification fatigue. Precision over noise.",
    color: "var(--green)",
    badge: "Precision",
  },
  {
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5" aria-hidden="true">
        <path d="M10 3v14M3 10h14" stroke="var(--red)" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="10" cy="10" r="7" stroke="var(--red)" strokeWidth="1.3" />
      </svg>
    ),
    title: "Zero-Dependency Override",
    desc:
      "The hardware layer works independently. Even with zero app users, the LoRa signal still triggers the intersection — the corridor still clears.",
    color: "var(--red)",
    badge: "Failsafe",
  },
];

/* ─────────────────────────────────────────────
   Main AppDemo section
   ───────────────────────────────────────────── */
export default function AppDemo() {
  return (
    <section
      id="app"
      className="relative section-padding overflow-hidden"
      style={{ background: "var(--asphalt)" }}
    >
      {/* Green ambient glow — bottom left */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-[480px] h-[480px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,255,102,0.05) 0%, transparent 70%)",
          transform: "translate(-30%, 30%)",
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
          <motion.div variants={fadeUp} className="badge badge-green mb-6">
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse-dot"
              style={{ background: "var(--green)" }}
            />
            The Civilian Layer
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-display"
            style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
          >
            A Community of
            <br />
            <span style={{ color: "var(--green)" }}>Safety</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            SafePath is more than an emergency tool. It is a hyper-local social network
            that turns every driver into an active participant in road safety — bridging
            the gap that hardware alone cannot cover.
          </motion.p>
        </motion.div>

        {/* Phone + features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-16">
          {/* Phone mockup */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeLeft}
          >
            <PhoneMockup />
          </motion.div>

          {/* Feature cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {FEATURES.map((f, i) => (
              <FeatureCard key={f.title} {...f} delay={i * 0.1} />
            ))}
          </motion.div>
        </div>

        {/* Impact stats */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="glass-strong p-6 md:p-10"
        >
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3 mb-8">
            <div className="badge badge-cyan">Real-World Impact</div>
            <div className="h-px flex-1 min-w-[40px]" style={{ background: "var(--border)" }} />
            <span className="text-data text-xs" style={{ color: "var(--text-muted)" }}>
              Projected outcomes · SafePath V2I Ecosystem
            </span>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { val: "7×", label: "Faster Emergency Response", color: "var(--green)" },
              { val: "↓82%", label: "Panic Braking Incidents", color: "var(--cyan)" },
              { val: "3 km", label: "Pre-Alert RF Radius", color: "var(--amber)" },
              { val: "0", label: "Human Interventions Required", color: "var(--text-primary)" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col gap-2"
              >
                <span
                  className="font-display text-3xl md:text-4xl font-bold"
                  style={{ fontFamily: "var(--font-display)", color: stat.color }}
                >
                  {stat.val}
                </span>
                <span
                  className="text-label text-[11px] leading-snug"
                  style={{ color: "var(--text-secondary)", fontFamily: "var(--font-ui)" }}
                >
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}