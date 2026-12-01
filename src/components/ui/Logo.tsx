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

const FLY = 2.2; // seconds the logo takes to glide from the centre to the navbar
const SIZE = "h-[1.35rem] md:h-[1.9rem]"; // trishul height inside the 48px tile (leaves headroom for the flames)

/** A flame: an orange teardrop with a yellow core that licks up and sways. */
function Wisp({ left, top, w, h, delay }: { left: string; top: string; w: number; h: number; delay: number }) {
  return (
    // outer: the flame slowly kindles (grows from a spark and brightens)
    <motion.span
      aria-hidden
      className="absolute"
      style={{ left, top, width: w, height: h, x: "-50%", y: "-92%", transformOrigin: "50% 100%" }}
      initial={{ opacity: 0, scale: 0.15 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 3, delay, ease: [0.22, 0.6, 0.3, 1] }}
    >
      {/* inner: gentle, slow flicker once lit */}
      <motion.svg
        viewBox="0 0 10 16"
        className="h-full w-full overflow-visible"
        style={{ transformOrigin: "50% 100%" }}
        animate={{ scaleY: [1, 1.1, 0.95, 1.06, 1], scaleX: [1, 0.93, 1.05, 0.96, 1], rotate: [0, -3, 2, -2, 0] }}
        transition={{ duration: 3.2, delay: delay + 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <defs>
          <linearGradient id="flame-o" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#ff4a00" />
            <stop offset="0.6" stopColor="#ff8a1f" />
            <stop offset="1" stopColor="#ffc233" />
          </linearGradient>
        </defs>
        <path d="M5 0C6.3 4.5 10 7 10 11.2 10 14 7.8 16 5 16S0 14 0 11.2C0 8.6 2.4 7 3 4.2 3.8 5.3 4.2 6 4.4 6.6 4.9 4.6 5.3 2.4 5 0z" fill="url(#flame-o)" />
        <path d="M5 6.5c.9 2.6 2.7 3.6 2.7 6C7.7 14.4 6.5 16 5 16s-2.7-1.6-2.7-3.5c0-1.6 1.4-2.6 2.7-6z" fill="#fff1a8" opacity="0.95" />
      </motion.svg>
    </motion.span>
  );
}

/**
 * The trishul with fire: a band of flame sweeps up the shaft through the prongs (clipped to the trishul's
 * own shape), and one flame keeps flickering over the three tips.
 */
export function FlameTrishul({ delay = 0 }: { delay?: number }) {
  const mask = {
    WebkitMaskImage: "url(/media/trishul.png)",
    maskImage: "url(/media/trishul.png)",
    WebkitMaskSize: "100% 100%",
    maskSize: "100% 100%",
  } as const;
  return (
    <span className={`relative inline-block aspect-[100/235] ${SIZE}`}>
      <TrishulGlyph className="h-full w-full" />
      {/* fire climbing the trishul, over and over */}
      <span className="absolute inset-0" style={{ filter: "drop-shadow(0 0 2px #ff6b1a)" }}>
        <motion.span
          className="absolute inset-0"
          style={{
            ...mask,
            backgroundImage:
              "linear-gradient(0deg, rgba(255,60,0,0) 0%, #ff3d00 22%, #ff8a1f 38%, #ffd35a 48%, #fff4b8 52%, #ff8a1f 62%, rgba(255,60,0,0) 78%)",
            backgroundSize: "100% 320%",
            backgroundRepeat: "no-repeat",
          }}
          initial={{ backgroundPositionY: "100%", opacity: 0 }}
          animate={{ backgroundPositionY: ["100%", "0%"], opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 3.6,
            delay: delay + 1,
            ease: "easeOut",
            repeat: Infinity,
            repeatDelay: 4,
            opacity: { duration: 3.6, delay: delay + 1, times: [0, 0.12, 0.8, 1], repeat: Infinity, repeatDelay: 4 },
          }}
        />
      </span>
      {/* one flame sitting over all three tips */}
      <Wisp left="50%" top="22%" w={17} h={18} delay={delay + 0.2} />
    </span>
  );
}

/**
 * Brand mark. With `morph` (the navbar logo that the intro flies into) the eye dissolves into the
 * trishul *while* the logo glides across — no blink, one continuous motion. The eye is never the final mark.
 * Without it (footer, etc.) the flaming trishul is shown directly.
 */
function Mark({ morph }: { morph: boolean }) {
  const reduce = useReducedMotion();
  if (reduce) return <TrishulGlyph className={`${SIZE} w-auto`} />;
  if (!morph) return <FlameTrishul />;
  const ease = [0.65, 0, 0.35, 1] as const;
  return (
    <span className="relative grid h-7 w-7 place-items-center md:h-10 md:w-10">
      {/* eye: turns orange on the whitening tile, then shrinks and turns away */}
      <motion.span
        className="absolute inset-0 grid place-items-center"
        initial={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)", color: "#ffffff" }}
        animate={{ opacity: 0, scale: 0.5, rotate: 90, filter: "blur(3px)", color: "#ff6b1a" }}
        transition={{ duration: FLY * 0.7, ease }}
      >
        <EyeGlyph className="h-6 w-6 md:h-9 md:w-9" />
      </motion.span>
      {/* trishul: grows in from the same point, turning into place, then catches fire */}
      <motion.span
        className="absolute inset-0 grid place-items-center"
        initial={{ opacity: 0, scale: 0.5, rotate: -90, filter: "blur(3px)" }}
        animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
        transition={{ duration: FLY * 0.7, delay: FLY * 0.3, ease }}
      >
        <FlameTrishul delay={FLY + 0.2} />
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
    <span className="flex items-center gap-2 md:gap-2.5">
      <motion.span
        layoutId={shared ? "brand-mark" : undefined}
        transition={{ layout: { duration: FLY, ease: [0.65, 0, 0.35, 1] }, backgroundColor: { duration: FLY, ease: [0.65, 0, 0.35, 1] } }}
        initial={shared ? { backgroundColor: "#ff6b1a" } : false}
        animate={{ backgroundColor: "#ffffff" }}
        className="grid h-9 w-9 place-items-center rounded-lg text-white shadow-[0_0_20px_#ff6b1a66] md:h-12 md:w-12 md:rounded-xl"
      >
        <Mark morph={shared} />
      </motion.span>
      <motion.span
        layoutId={shared ? "brand-name" : undefined}
        transition={{ layout: { duration: FLY, ease: [0.65, 0, 0.35, 1] } }}
        className={`font-display text-xl leading-none whitespace-nowrap md:text-3xl ${light ? "text-white" : "text-brand-ink"}`}
      >
        Trinetra <span className="text-brand-orange">Media</span>
      </motion.span>
    </span>
  );
}
