"use client";

import { motion } from "framer-motion";

/** The "third eye" mark — shared by the logo and the intro animation. */
export function EyeGlyph({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Trinetra = "third eye" — an eye mark on an orange tile.
 * `shared` gives the mark and wordmark layoutIds so the intro can fly into this spot.
 */
export default function Logo({ light = true, shared = false }: { light?: boolean; shared?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <motion.span
        layoutId={shared ? "brand-mark" : undefined}
        className="grid h-10 w-10 place-items-center rounded-xl bg-brand-orange text-white shadow-[0_0_20px_#ff6b1a66]"
      >
        <EyeGlyph />
      </motion.span>
      <motion.span
        layoutId={shared ? "brand-name" : undefined}
        className={`font-display text-2xl leading-none whitespace-nowrap ${light ? "text-white" : "text-brand-ink"}`}
      >
        Trinetra <span className="text-brand-orange">Media</span>
      </motion.span>
    </span>
  );
}
