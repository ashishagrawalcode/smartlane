"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX   = useMotionValue(-100);
  const ringY   = useMotionValue(-100);

  const smoothX     = useSpring(cursorX, { damping: 28, stiffness: 350, mass: 0.5 });
  const smoothY     = useSpring(cursorY, { damping: 28, stiffness: 350, mass: 0.5 });
  const ringSmoothX = useSpring(ringX,   { damping: 22, stiffness: 180, mass: 0.8 });
  const ringSmoothY = useSpring(ringY,   { damping: 22, stiffness: 180, mass: 0.8 });

  const isHoveringRef = useRef(false);
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
    };

    const isInteractive = (target: HTMLElement) =>
      target.tagName === "A" ||
      target.tagName === "BUTTON" ||
      target.getAttribute("data-cursor") === "expand" ||
      !!target.closest("a") ||
      !!target.closest("button") ||
      !!target.closest("[data-cursor='expand']");

    const onEnter = (e: Event) => {
      if (!isInteractive(e.target as HTMLElement) || isHoveringRef.current) return;
      isHoveringRef.current = true;
      if (dotRef.current) {
        dotRef.current.style.transform = "scale(0) translate(-50%, -50%)";
        dotRef.current.style.opacity   = "0";
      }
      if (ringRef.current) {
        ringRef.current.style.width       = "48px";
        ringRef.current.style.height      = "48px";
        ringRef.current.style.borderColor = "var(--cyan)";
        ringRef.current.style.boxShadow   = "0 0 16px rgba(0,229,255,0.4)";
      }
    };

    const onLeave = (e: Event) => {
      if (!isInteractive(e.target as HTMLElement) || !isHoveringRef.current) return;
      isHoveringRef.current = false;
      if (dotRef.current) {
        dotRef.current.style.transform = "scale(1) translate(-50%, -50%)";
        dotRef.current.style.opacity   = "1";
      }
      if (ringRef.current) {
        ringRef.current.style.width       = "32px";
        ringRef.current.style.height      = "32px";
        ringRef.current.style.borderColor = "rgba(255,255,255,0.3)";
        ringRef.current.style.boxShadow   = "none";
      }
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onEnter);
    document.addEventListener("mouseout", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onEnter);
      document.removeEventListener("mouseout", onLeave);
    };
  }, [cursorX, cursorY, ringX, ringY]);

  return (
    <>
      <motion.div
        ref={ringRef}
        style={{ left: ringSmoothX, top: ringSmoothY, translateX: "-50%", translateY: "-50%" }}
        className="pointer-events-none fixed z-[9999] w-8 h-8 rounded-full border border-white/30 transition-[width,height,border-color,box-shadow] duration-200"
      />
      <motion.div
        ref={dotRef}
        style={{ left: smoothX, top: smoothY, translateX: "-50%", translateY: "-50%" }}
        className="pointer-events-none fixed z-[9999] w-1.5 h-1.5 rounded-full bg-white transition-[transform,opacity] duration-150"
      />
    </>
  );
}