"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

/** The "third eye" mark — shared by the logo and the intro animation. */
export function EyeGlyph({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Trishul from the Trinetra Media logo, solid black (cut out of the brand artwork). */
export function TrishulGlyph({ className = "h-10 w-auto" }: { className?: string }) {
  return <Image src="/media/trishul.png" alt="" width={100} height={235} className={className} draggable={false} />;
}

const FLY = 1.2; // seconds the logo takes to glide from the centre to the navbar

/**
 * Brand mark. With `morph` (the navbar logo that the intro flies into) the eye dissolves into the
 * trishul *while* the logo glides across — no blink, one continuous motion. The eye is never the final mark.
 * Without it (footer, etc.) the trishul is shown directly.
 */
function Mark({ morph }: { morph: boolean }) {
  const reduce = useReducedMotion();
  if (!morph || reduce) return <TrishulGlyph />;
  const t = { duration: FLY, ease: [0.76, 0, 0.24, 1] as const };
  return (
    <span className="relative grid h-10 w-10 place-items-center">
      {/* eye: softly blurs, shrinks and turns away as the logo moves */}
      <motion.span
        className="absolute inset-0 grid place-items-center text-white"
        initial={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
        animate={{ opacity: 0, scale: 0.5, rotate: 90, filter: "blur(3px)" }}
        transition={t}
      >
        <EyeGlyph className="h-9 w-9" />
      </motion.span>
      {/* trishul: grows in from the same point, turning into place */}
      <motion.span
        className="absolute inset-0 grid place-items-center text-black"
        initial={{ opacity: 0, scale: 0.5, rotate: -90, filter: "blur(3px)" }}
        animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
        transition={t}
      >
        <TrishulGlyph />
      </motion.span>
    </span>
  );
}

/**
 * Trinetra = "third eye" — shown as a trishul on an orange tile — an eye mark on an orange tile.
 * `shared` gives the mark and wordmark layoutIds so the intro can fly into this spot.
 */
export default function Logo({ light = true, shared = false }: { light?: boolean; shared?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <motion.span
        layoutId={shared ? "brand-mark" : undefined}
        transition={{ layout: { duration: FLY, ease: [0.76, 0, 0.24, 1] } }}
        className="grid h-12 w-12 place-items-center rounded-xl bg-brand-orange text-white shadow-[0_0_20px_#ff6b1a66]"
      >
        <Mark morph={shared} />
      </motion.span>
      <motion.span
        layoutId={shared ? "brand-name" : undefined}
        transition={{ layout: { duration: FLY, ease: [0.76, 0, 0.24, 1] } }}
        className={`font-display text-3xl leading-none whitespace-nowrap ${light ? "text-white" : "text-brand-ink"}`}
      >
        Trinetra <span className="text-brand-orange">Media</span>
      </motion.span>
    </span>
  );
}
