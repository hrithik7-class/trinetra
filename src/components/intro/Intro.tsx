"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useIntro } from "./IntroContext";

const NAME = "TRINETRA";
const SUB = "SPORTS";
const TAGLINE = "Sports Content & Media Studio";

/** localStorage flag: the intro only plays on a visitor's first ever visit. */
export const INTRO_SEEN_KEY = "trinetra-intro-seen";

const DURATION = 3200; // ms before the logo + name fly to the navbar

// Timeline (seconds)
const T_LOGO = 0.1; //   orange tile springs in, alone in the centre, glow builds behind it
const T_EYE = 0.25; //   eye outline draws itself
const T_PUPIL = 0.8; //  pupil pops in
const T_BLINK = 1.0; //  one blink
const T_OPEN = 1.1; //   name slot opens under the logo
const T_TYPE = 1.25; //  company name is typed letter by letter
const STEP = 0.05; //    seconds per letter
const T_LINE = T_TYPE + (NAME.length + SUB.length + 1) * STEP + 0.05; // orange rule grows out from the centre
const T_TAG = T_LINE + 0.15; // spaced tagline fades in letter by letter
const T_OUT = 2.85; //   rule + tagline fade so only logo + name fly to the navbar

/**
 * Opening sequence (inspired by ranchititans.com's crest → rule → tagline intro):
 *  1. charcoal screen, the logo appears alone with a glow; the "third eye" draws + blinks
 *  2. TRINETRA SPORTS is typed out beneath it with a caret
 *  3. an orange rule grows out from the centre, tagline appears under it
 *  4. logo + name fly into the navbar (shared layoutIds with <Logo shared />),
 *     the screen wipes up and the hero animates in.
 * Plays on a visitor's first visit only (can be skipped); never for reduced-motion users.
 */
export default function Intro() {
  const { done, finish } = useIntro();

  useEffect(() => {
    let seen = false;
    try {
      seen = !!localStorage.getItem(INTRO_SEEN_KEY);
    } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish(true);
      return;
    }
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);
    // Remember the visit as soon as the intro is on screen, so a reload part-way through doesn't replay it.
    // (Deferred one tick so React's dev double-run of effects doesn't read its own flag.)
    const mark = setTimeout(() => {
      try {
        localStorage.setItem(INTRO_SEEN_KEY, "1");
      } catch {}
    }, 0);
    const t = setTimeout(() => finish(), DURATION);
    return () => {
      clearTimeout(mark);
      clearTimeout(t);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  const letters = [
    ...NAME.split("").map((l) => ({ l, orange: false })),
    { l: " ", orange: false },
    ...SUB.split("").map((l) => ({ l, orange: true })),
  ];

  return (
    <>
      {/* Backdrop — sits under the navbar (z-50) so the logo can land on top of it */}
      <AnimatePresence>
        {!done && (
          <motion.div
            key="intro-bg"
            initial={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
            className="intro-root fixed inset-0 z-40 bg-brand-ink"
          >
            <div className="backing-drift absolute inset-0 opacity-30" />
            {/* glow that builds behind the logo, then breathes */}
            <motion.div
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: [0, 1, 0.7, 1], scale: [0.4, 1, 0.95, 1.05] }}
              transition={{ duration: 3, delay: T_LOGO, times: [0, 0.3, 0.65, 1], ease: "easeInOut" }}
              className="absolute top-1/2 left-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,107,26,0.28)_0%,rgba(255,107,26,0.08)_40%,transparent_70%)]"
            />
            {/* vignette */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.6)_100%)]" />
          </motion.div>
        )}
      </AnimatePresence>

      {!done && (
        <button
          type="button"
          onClick={() => finish()}
          className="intro-root fixed right-5 bottom-6 z-[70] rounded-full border border-white/25 px-5 py-2 font-heading text-sm font-semibold tracking-[0.25em] text-white/80 uppercase hover:border-white hover:text-white"
        >
          Skip
        </button>
      )}

      {/* Big brand — unmounts on finish so <Logo shared /> in the navbar animates from here */}
      {!done && (
        <div className="intro-root pointer-events-none fixed inset-0 z-[60] grid grid-cols-1 place-items-center px-6">
          <div className="flex flex-col items-center">
            <motion.span
              layoutId="brand-mark"
              initial={{ scale: 0, rotate: -25, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 120, damping: 14, delay: T_LOGO }}
              className="grid h-24 w-24 shrink-0 place-items-center rounded-[1.6rem] bg-brand-orange text-white shadow-[0_0_90px_#ff6b1a99] sm:h-32 sm:w-32 sm:rounded-[2rem]"
            >
              <motion.svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.4}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-14 w-14 sm:h-[4.5rem] sm:w-[4.5rem]"
                animate={{ scaleY: [1, 0.08, 1] }}
                transition={{ duration: 0.35, delay: T_BLINK }}
              >
                <motion.path
                  d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, delay: T_EYE, ease: "easeInOut" }}
                />
                <motion.circle
                  cx="12"
                  cy="12"
                  r="3.2"
                  fill="currentColor"
                  stroke="none"
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.4, 1] }}
                  transition={{ duration: 0.3, delay: T_PUPIL }}
                  style={{ transformOrigin: "12px 12px" }}
                />
              </motion.svg>
            </motion.span>

            {/* Name slot starts at zero height so the logo sits alone in the centre, then opens up */}
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              transition={{ duration: 0.35, delay: T_OPEN, ease: [0.65, 0, 0.35, 1] }}
              className="overflow-hidden"
            >
              <motion.span
                layoutId="brand-name"
                className="relative mt-7 block font-display text-[length:min(12vw,6rem)] leading-none whitespace-nowrap text-white"
              >
                {letters.map(({ l, orange }, i) => {
                  const last = i === letters.length - 1;
                  return (
                    <span key={i} className="relative">
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.01, delay: T_TYPE + i * STEP }}
                        className={orange ? "text-brand-orange" : undefined}
                      >
                        {l === " " ? " " : l}
                      </motion.span>
                      {/* typing caret: sits right after the newest letter, blinks a few times at the end */}
                      <motion.span
                        aria-hidden
                        initial={{ opacity: 0 }}
                        animate={{ opacity: last ? [0, 1, 1, 0, 0, 1, 1, 0] : [0, 1, 1, 0] }}
                        transition={
                          last
                            ? { duration: 0.8, delay: T_TYPE + i * STEP, times: [0, 0.01, 0.24, 0.25, 0.5, 0.51, 0.74, 0.75], ease: "linear" }
                            : { duration: STEP, delay: T_TYPE + i * STEP, times: [0, 0.01, 0.97, 1], ease: "linear" }
                        }
                        className="absolute top-[0.08em] -right-[0.14em] h-[0.8em] w-[0.08em] bg-brand-orange"
                      />
                    </span>
                  );
                })}
              </motion.span>
            </motion.div>

            {/* orange rule + spaced tagline — slot opens just before the rule, fades before the fly-out */}
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              transition={{ duration: 0.3, delay: T_LINE - 0.15, ease: [0.65, 0, 0.35, 1] }}
              className="overflow-hidden"
            >
              <motion.div
                animate={{ opacity: [1, 1, 0] }}
                transition={{ duration: 0.3, delay: T_OUT, times: [0, 0.01, 1] }}
                className="flex w-[min(86vw,640px)] flex-col items-center pt-7"
              >
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.5, delay: T_LINE, ease: [0.19, 1, 0.22, 1] }}
                  className="h-px w-full bg-gradient-to-r from-transparent via-brand-orange to-transparent shadow-[0_0_12px_#ff6b1a]"
                />
                <p className="mt-5 text-center font-heading text-[11px] font-semibold tracking-[0.25em] whitespace-nowrap text-white/70 uppercase sm:text-sm sm:tracking-[0.5em]">
                  {TAGLINE.split("").map((c, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.25, delay: T_TAG + i * 0.01 }}
                    >
                      {c === " " ? " " : c}
                    </motion.span>
                  ))}
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      )}
    </>
  );
}
