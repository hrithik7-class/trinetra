"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Editorial section label:  02 ——— Selected Work
 * Replaces the generic "pill badge with pulsing dot".
 */
export function Eyebrow({ index, children, dark = false }: { index: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className="flex items-center gap-3 font-heading text-sm font-semibold tracking-[0.28em] uppercase">
      <span className="text-brand-orange tabular-nums">{index}</span>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        className={`h-px w-12 origin-left ${dark ? "bg-white/40" : "bg-brand-ink/30"}`}
      />
      <span className={dark ? "text-white/70" : "text-brand-ink/60"}>{children}</span>
    </div>
  );
}

/**
 * Hand-drawn marker underline that draws itself when scrolled into view.
 * The word keeps the heading colour; the orange stroke sits behind its lower half.
 */
export function Underline({ children, delay = 0.3 }: { children: ReactNode; delay?: number }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <svg
        viewBox="0 0 300 30"
        preserveAspectRatio="none"
        aria-hidden
        className="pointer-events-none absolute -bottom-[0.06em] left-[-2%] z-0 h-[0.42em] w-[104%]"
      >
        <motion.path
          d="M4 20 C 60 9, 130 6, 200 11 S 280 18, 296 12"
          fill="none"
          stroke="#FF6B1A"
          strokeWidth="13"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, delay, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
      <span className="relative z-10">{children}</span>
    </span>
  );
}

/** Heading block used by the content sections. */
export default function SectionHeading({
  index,
  label,
  children,
  intro,
  dark = false,
  className = "",
}: {
  index: string;
  label: string;
  children: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
      className={className}
    >
      <Eyebrow index={index} dark={dark}>
        {label}
      </Eyebrow>
      <h2
        className={`mt-5 font-display text-5xl leading-[0.92] sm:text-6xl md:text-7xl ${dark ? "text-white" : "text-brand-ink"}`}
      >
        {children}
      </h2>
      {intro && (
        <p className={`mt-5 max-w-xl text-base leading-relaxed sm:text-lg ${dark ? "text-brand-silver" : "text-brand-muted"}`}>
          {intro}
        </p>
      )}
    </motion.div>
  );
}
