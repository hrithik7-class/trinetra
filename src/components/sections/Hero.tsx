"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { CalendarDays, Heart, MessageCircle, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SCHEDULE_URL, SERVICES, WHATSAPP_URL } from "@/lib/data";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { useIntro } from "@/components/intro/IntroContext";

const EASE = [0.19, 1, 0.22, 1] as const;

/* ------------------------------------------------------------------ */
/* Pitch markings that draw themselves in                              */
/* ------------------------------------------------------------------ */

function PitchLines({ play }: { play: boolean }) {
  const paths = [
    "M40 40 H1160 V660 H40 Z", // touchlines
    "M600 40 V660", // halfway line
    "M40 200 H210 V500 H40", // left box
    "M40 280 H110 V420 H40", // left six-yard
    "M1160 200 H990 V500 H1160", // right box
    "M1160 280 H1090 V420 H1160", // right six-yard
    "M210 290 A 70 70 0 0 1 210 410", // left D
    "M990 290 A 70 70 0 0 0 990 410", // right D
  ];
  return (
    <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <g fill="none" stroke="white" strokeOpacity="0.07" strokeWidth="2">
        {paths.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            initial={{ pathLength: 0 }}
            animate={play ? { pathLength: 1 } : undefined}
            transition={{ duration: 1.6, delay: 0.1 + i * 0.08, ease: "easeInOut" }}
          />
        ))}
        <motion.circle
          cx="600"
          cy="350"
          r="95"
          initial={{ pathLength: 0 }}
          animate={play ? { pathLength: 1 } : undefined}
          transition={{ duration: 1.6, delay: 0.3, ease: "easeInOut" }}
        />
      </g>
      <circle cx="600" cy="350" r="4" fill="white" fillOpacity="0.12" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Broadcast chrome: viewfinder corners, REC + running timecode        */
/* ------------------------------------------------------------------ */

function Timecode() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");
      if (ref.current) ref.current.textContent = `${pad(t / 3600)}:${pad((t / 60) % 60)}:${pad(t % 60)}:${pad((t * 25) % 25)}`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <span ref={ref} className="tabular-nums">
      00:00:00:00
    </span>
  );
}

function Viewfinder({ show }: { show: boolean }) {
  const corner = "absolute h-8 w-8 border-white/35";
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.04 }}
      animate={show ? { opacity: 1, scale: 1 } : undefined}
      transition={{ duration: 1, ease: EASE }}
      className="pointer-events-none absolute inset-x-4 top-24 bottom-16 hidden sm:block lg:inset-x-8"
    >
      <span className={`${corner} top-0 left-0 border-t-2 border-l-2`} />
      <span className={`${corner} top-0 right-0 border-t-2 border-r-2`} />
      <span className={`${corner} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${corner} right-0 bottom-0 border-r-2 border-b-2`} />
      <div className="absolute top-3 right-12 flex items-center gap-3 font-heading text-xs font-semibold tracking-[0.25em] text-white/60 uppercase">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" /> Rec
        </span>
        <Timecode />
        <span className="hidden md:inline">4K · 50FPS</span>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Word filled with an orange-graded match photo that slowly pans      */
/* ------------------------------------------------------------------ */

function PhotoWord({ children, src }: { children: string; src: string }) {
  return (
    <span
      className="animate-[pan_14s_ease-in-out_infinite_alternate] bg-clip-text pr-[0.03em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.25)]"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(255,107,26,0.15), rgba(255,107,26,0.55)), url(${src})`,
        backgroundSize: "auto, 160%",
        backgroundPosition: "center, 0% 50%",
      }}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Auto-cycling reel stack                                             */
/* ------------------------------------------------------------------ */

const REELS = [
  { video: "/media/video/reel-freestyle.mp4", poster: "/media/img/reel-freestyle-poster.jpg", tag: "Reel", caption: "Freestyle Friday ⚽🔥" },
  { video: "/media/video/goal.mp4", poster: "/media/img/goal.jpg", tag: "Matchday", caption: "Goal of the week ⚽" },
  { video: "/media/video/crowd-cheering.mp4", poster: "/media/img/crowd-cheering-poster.jpg", tag: "Fans", caption: "The stands, from the stands" },
];
const REEL_MS = 3800;

function ReelStack({ play }: { play: boolean }) {
  const [front, setFront] = useState(0);

  useEffect(() => {
    if (!play) return;
    const t = setInterval(() => setFront((f) => (f + 1) % REELS.length), REEL_MS);
    return () => clearInterval(t);
  }, [play]);

  return (
    <div className="relative mx-auto h-[420px] w-[236px] sm:h-[500px] sm:w-[280px]">
      {REELS.map((r, i) => {
        const pos = (i - front + REELS.length) % REELS.length; // 0 = front
        const isFront = pos === 0;
        return (
          <motion.div
            key={r.video}
            initial={{ opacity: 0, y: 80, rotate: 0 }}
            animate={
              play
                ? { opacity: pos === 2 ? 0.55 : 1, x: pos * 46, y: pos * -14, rotate: pos * 7, scale: 1 - pos * 0.07 }
                : undefined
            }
            transition={{ duration: 0.8, ease: EASE, delay: play && front === 0 ? 0.6 + i * 0.1 : 0 }}
            style={{ zIndex: 10 - pos }}
            className="absolute inset-0 origin-bottom-left overflow-hidden rounded-[1.8rem] border border-white/15 bg-brand-charcoal shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]"
          >
            {isFront ? (
              <video
                key={front}
                src={r.video}
                poster={r.poster}
                autoPlay
                muted
                loop
                playsInline
                aria-hidden
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={r.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80" />

            {/* reel chrome */}
            <div className="absolute inset-x-3 top-3">
              <div className="flex gap-1">
                {REELS.map((_, k) => (
                  <span key={k} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25">
                    {isFront && k === i && (
                      <motion.span
                        key={front}
                        className="block h-full bg-white"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: REEL_MS / 1000, ease: "linear" }}
                      />
                    )}
                    {k < i && <span className="block h-full w-full bg-white/70" />}
                  </span>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="flex items-center gap-2 text-[11px] font-semibold">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-orange text-[9px] font-bold">TM</span>
                  trinetra.media
                </span>
                <span className="rounded-full bg-brand-orange px-2 py-0.5 font-heading text-[10px] font-semibold tracking-[0.2em] uppercase">
                  {r.tag}
                </span>
              </div>
            </div>
            <div className="absolute right-3 bottom-20 flex flex-col items-center gap-3 text-white">
              <Heart className="h-5 w-5 fill-brand-orange text-brand-orange" />
              <MessageCircle className="h-5 w-5" />
              <Send className="h-5 w-5" />
            </div>
            <p className="absolute inset-x-3 bottom-4 text-sm font-semibold">{r.caption}</p>
          </motion.div>
        );
      })}

      {/* lower-third label */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={play ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: 0.7, delay: 1.2, ease: EASE }}
        className="absolute -bottom-6 -left-10 z-20 flex items-stretch overflow-hidden rounded-md shadow-xl sm:-left-16"
      >
        <span className="bg-brand-orange px-3 py-2 font-heading text-xs font-bold tracking-[0.2em] uppercase">Now showing</span>
        <AnimatePresence mode="wait">
          <motion.span
            key={front}
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white px-3 py-2 font-heading text-xs font-bold tracking-[0.2em] whitespace-nowrap text-brand-ink uppercase"
          >
            {REELS[front].tag} content
          </motion.span>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Services ticker                                                     */
/* ------------------------------------------------------------------ */

function Ticker() {
  const items = SERVICES.map((s) => s.title);
  return (
    <div className="absolute inset-x-0 bottom-0 z-20 flex h-12 items-stretch overflow-hidden border-t border-white/10 bg-brand-orange text-white">
      <span className="relative z-10 flex shrink-0 items-center gap-2 bg-brand-ink px-5 font-heading text-sm font-bold tracking-[0.25em] uppercase">
        <span className="h-2 w-2 animate-pulse rounded-full bg-brand-orange" /> On air
      </span>
      <div className="flex overflow-hidden">
        <div className="animate-marquee flex shrink-0 items-center">
          {[...items, ...items, ...items, ...items].map((t, i) => (
            <span key={i} className="flex items-center gap-6 px-6 font-display text-2xl leading-none whitespace-nowrap">
              {t} <span className="text-brand-ink">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { done } = useIntro(); // hold the entrance until the intro hands over
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const pitchScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 60 },
    animate: done ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section id="hero" ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden bg-brand-ink pb-12 text-white">
      {/* Backdrop: pitch + floodlight glows + grain */}
      <motion.div style={{ scale: pitchScale }} className="absolute inset-0">
        <PitchLines play={done} />
      </motion.div>
      <div className="ambient-glow absolute -top-48 left-1/4 h-[520px] w-[520px] rounded-full bg-brand-orange/25 blur-[140px]" />
      <div className="ambient-glow absolute right-0 -bottom-40 h-[480px] w-[480px] rounded-full bg-brand-orange/20 blur-[140px] [animation-delay:-6s]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <Viewfinder show={done} />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-5 pt-32 pb-16 sm:px-10 lg:grid-cols-[1.35fr_1fr] lg:pt-28"
      >
        {/* Copy */}
        <div>
          <motion.div {...rise(0)} className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 rounded-sm bg-red-600 px-2 py-1 font-heading text-[11px] font-bold tracking-[0.2em] uppercase">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" /> Live
            </span>
            <span className="font-heading text-sm font-semibold tracking-[0.3em] text-white/60 uppercase">
              Sports Content &amp; Media Studio
            </span>
          </motion.div>

          <h1 className="mt-6 font-display leading-[0.86]">
            <motion.span
              {...rise(0.1)}
              className="block text-3xl text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.7)] sm:text-5xl lg:text-6xl"
            >
              We craft the stories of
            </motion.span>
            <motion.span {...rise(0.25)} className="mt-2 flex items-end gap-3 text-[5.2rem] sm:text-[8rem] lg:text-[9.5rem] xl:text-[11rem]">
              <PhotoWord src="/media/img/goal.jpg">TEAMS</PhotoWord>
              <span className="text-brand-orange">&amp;</span>
            </motion.span>
            <motion.span {...rise(0.4)} className="block text-[5.2rem] text-white sm:text-[8rem] lg:text-[9.5rem] xl:text-[11rem]">
              Leagues<span className="text-brand-orange">.</span>
            </motion.span>
          </h1>

          <motion.p {...rise(0.55)} className="mt-6 max-w-lg text-lg text-white/70 sm:text-xl">
            Through bold, smart and standout content — from matchday reels to brand kits, built to win attention.
          </motion.p>

          <motion.div {...rise(0.7)} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={SCHEDULE_URL}
              className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-brand-orange px-7 py-4 font-heading text-lg font-bold tracking-[0.15em] uppercase shadow-[0_0_40px_#ff6b1a66] transition-all hover:scale-105 hover:bg-brand-orange-dark"
            >
              <CalendarDays className="h-5 w-5" /> Schedule a call
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 font-heading text-lg font-bold tracking-[0.15em] uppercase transition-colors hover:border-white hover:bg-white hover:text-brand-ink"
            >
              <WhatsAppIcon /> Say hi on WhatsApp
            </a>
          </motion.div>
        </div>

        {/* Reels */}
        <div className="flex justify-center lg:justify-end lg:pr-16">
          <ReelStack play={done} />
        </div>
      </motion.div>

      <Ticker />
    </section>
  );
}
