"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { BENEFITS } from "@/lib/data";
import { Eyebrow } from "@/components/ui/SectionHeading";

/* ------------------------------------------------------------------ */
/* Board pieces: tape, pin, and the draggable wrapper                  */
/* ------------------------------------------------------------------ */

function Tape({ className = "", orange = false }: { className?: string; orange?: boolean }) {
  return (
    <span
      aria-hidden
      className={`absolute z-10 h-7 w-24 shadow-sm backdrop-blur-[1px] ${
        orange ? "bg-brand-orange/75" : "bg-[#f5efe3]/80"
      } [clip-path:polygon(3%_0,97%_4%,100%_100%,0_96%)] ${className}`}
    />
  );
}

function PushPin({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`absolute z-10 ${className}`}>
      <span className="block h-5 w-5 rounded-full bg-gradient-to-br from-[#ff9a5c] to-brand-orange-dark shadow-[0_3px_6px_rgba(0,0,0,0.35)]" />
      <span className="absolute top-1 left-1 h-1.5 w-1.5 rounded-full bg-white/70" />
    </span>
  );
}

type Spot = { l: string; t: string; w: string; r: number };

/** A piece pinned to the board. Absolutely placed on desktop, stacked on mobile. Draggable on desktop. */
function Piece({
  spot,
  index,
  board,
  canDrag,
  className = "",
  maxW = "max-w-[22rem]",
  children,
}: {
  spot: Spot;
  index: number;
  board: RefObject<HTMLDivElement | null>;
  canDrag: boolean;
  className?: string;
  /** Width cap when stacked on mobile */
  maxW?: string;
  children: ReactNode;
}) {
  const [z, setZ] = useState(1);
  return (
    <motion.div
      drag={canDrag}
      dragConstraints={board}
      dragElastic={0.12}
      dragMomentum={false}
      onDragStart={() => setZ(50)}
      onDragEnd={() => setZ(20)}
      initial={{ opacity: 0, y: -80, rotate: spot.r - 14 }}
      whileInView={{ opacity: 1, y: 0, rotate: spot.r }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 140, damping: 15, delay: index * 0.09 }}
      whileHover={{ scale: 1.03, rotate: 0, y: -6 }}
      whileDrag={{ scale: 1.06, rotate: spot.r / 2, cursor: "grabbing" }}
      style={{ "--l": spot.l, "--t": spot.t, "--w": spot.w, zIndex: z } as CSSProperties}
      className={`relative mx-auto w-full ${maxW} drop-shadow-[0_18px_25px_rgba(17,17,17,0.18)] lg:absolute lg:top-[var(--t)] lg:left-[var(--l)] lg:mx-0 lg:w-[var(--w)] lg:max-w-none ${
        canDrag ? "cursor-grab" : ""
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* The six artifacts                                                   */
/* ------------------------------------------------------------------ */

const [standOut, fanbase, sponsors, growth, pro, players] = BENEFITS;

/** 01 — Polaroid */
function Polaroid() {
  return (
    <div className="relative bg-white p-3 pb-5">
      <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-3" />
      <div className="relative aspect-square overflow-hidden bg-brand-ink">
        <Image src="/media/img/team-cheer.jpg" alt="Team huddle" fill sizes="300px" className="object-cover" draggable={false} />
      </div>
      <p className="mt-3 font-display text-2xl leading-none text-brand-ink">{standOut.title}</p>
      <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">{standOut.description}</p>
      <p className="absolute -right-3 -bottom-7 rotate-[-6deg] font-hand text-2xl text-brand-orange">top-tier, any league ✦</p>
    </div>
  );
}

/** 02 — Printed reel frame */
function Reel() {
  return (
    <div className="relative rounded-[1.4rem] bg-brand-ink p-1.5">
      <PushPin className="-top-2 left-1/2 -translate-x-1/2" />
      <div className="relative aspect-[9/16] overflow-hidden rounded-[1.1rem]">
        <video
          src="/media/video/fans-phones.mp4"
          poster="/media/img/fans-phones.jpg"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
        <Heart className="absolute right-2.5 bottom-24 h-5 w-5 fill-brand-orange text-brand-orange" />
        <div className="absolute inset-x-3 bottom-3 text-white">
          <p className="font-display text-xl leading-none">{fanbase.title}</p>
          <p className="mt-1 text-[10px] leading-snug text-white/75">{fanbase.description}</p>
        </div>
      </div>
    </div>
  );
}

/** 03 — Sponsor ticket */
function Ticket() {
  return (
    <div className="relative flex overflow-hidden rounded-xl bg-brand-orange text-white">
      {/* punched holes */}
      <span className="absolute top-1/2 -left-3 h-6 w-6 -translate-y-1/2 rounded-full bg-brand-grey" />
      <span className="absolute top-1/2 -right-3 h-6 w-6 -translate-y-1/2 rounded-full bg-brand-grey" />
      <div className="flex-1 p-5 pr-4">
        <p className="font-heading text-[11px] font-semibold tracking-[0.3em] text-white/80 uppercase">Partner Pass · All Access</p>
        <p className="mt-2 font-display text-3xl leading-none">{sponsors.title}</p>
        <p className="mt-2 text-xs leading-relaxed text-white/85">{sponsors.description}</p>
      </div>
      <div className="relative flex w-20 shrink-0 flex-col items-center justify-between border-l-2 border-dashed border-white/50 py-4">
        <p className="font-heading text-[10px] font-semibold tracking-[0.25em] [writing-mode:vertical-rl]">ADMIT · SPONSOR</p>
        {/* barcode */}
        <div className="flex h-8 items-stretch gap-[2px]">
          {[2, 1, 3, 1, 2, 1, 1, 3, 1, 2].map((w, i) => (
            <span key={i} className="bg-white" style={{ width: w }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** 04 — Checklist note */
function Checklist() {
  const items = ["Content calendar", "Performance tracking", "Media strategy"];
  return (
    <div
      className="relative bg-[#fdfcf8] px-5 pt-7 pb-5"
      style={{ backgroundImage: "repeating-linear-gradient(#fdfcf8 0 27px, #e8e4da 27px 28px)" }}
    >
      <Tape orange className="-top-3 left-6 rotate-[-8deg]" />
      <p className="font-display text-2xl leading-none text-brand-ink">{growth.title}</p>
      <ul className="mt-3 space-y-[3px]">
        {items.map((t, i) => (
          <motion.li
            key={t}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 + i * 0.2 }}
            className="flex items-center gap-2 font-hand text-2xl leading-[28px] text-brand-ink/85"
          >
            <span className="text-brand-orange">✓</span> {t}
          </motion.li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-brand-muted">…to boost visibility every week.</p>
    </div>
  );
}

/** 05 — Newspaper clipping */
function Clipping() {
  return (
    <div className="relative bg-[#f4f1ea] p-5 text-brand-ink [clip-path:polygon(0_1%,4%_0,9%_1.5%,15%_0,22%_1%,30%_0,38%_1.5%,46%_0,55%_1%,63%_0,71%_1.5%,79%_0,87%_1%,94%_0,100%_1%,99%_99%,93%_100%,86%_98.5%,78%_100%,70%_99%,62%_100%,54%_98.5%,46%_100%,38%_99%,30%_100%,22%_98.5%,14%_100%,7%_99%,0_100%)]">
      <div className="flex items-center justify-between border-b-2 border-brand-ink pb-1.5 font-heading text-[10px] font-semibold tracking-[0.25em] uppercase">
        <span>The Matchday Edition</span>
        <span>Sports · Media</span>
      </div>
      <p className="mt-3 font-display text-4xl leading-[0.9]">{pro.title}</p>
      <div className="mt-3 grid grid-cols-[1fr_1.1fr] gap-3">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src="/media/img/stadium-yellow.jpg"
            alt="Packed stadium"
            fill
            sizes="200px"
            className="object-cover grayscale contrast-125"
            draggable={false}
          />
        </div>
        <p className="font-serif text-[13px] leading-snug text-brand-ink/80 first-letter:float-left first-letter:mr-1 first-letter:font-display first-letter:text-4xl first-letter:leading-[0.8] first-letter:text-brand-orange">
          {pro.description}
        </p>
      </div>
    </div>
  );
}

/** 06 — Trading card */
function TradingCard() {
  return (
    <div className="group/card relative rounded-2xl bg-gradient-to-br from-brand-orange via-amber-400 to-brand-orange p-[3px]">
      <PushPin className="-top-2 right-6" />
      <div className="relative overflow-hidden rounded-[0.85rem] bg-brand-ink p-2.5 text-white">
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
          <Image src="/media/img/penalty-shot.jpg" alt="Player on the pitch" fill sizes="240px" className="object-cover" draggable={false} />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-transparent to-transparent" />
          {/* holo sheen */}
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-1000 group-hover/card:translate-x-full" />
          <span className="absolute top-2 left-2 rounded bg-brand-orange px-1.5 py-0.5 font-heading text-[10px] font-semibold tracking-[0.2em] uppercase">
            Rookie · 26
          </span>
          <p className="absolute inset-x-2 bottom-2 font-display text-2xl leading-none">{players.title}</p>
        </div>
        <p className="mt-2 text-[11px] leading-snug text-white/70">{players.description}</p>
      </div>
    </div>
  );
}

/** Board title card */
function TitleCard() {
  return (
    <div className="relative bg-brand-ink p-7 text-white">
      <Tape className="-top-3 -left-4 -rotate-12" />
      <Tape className="-right-4 -bottom-3 -rotate-12" />
      <p className="font-display text-4xl leading-[0.9] sm:text-5xl lg:text-[2.6rem] xl:text-5xl">
        More fans.
        <br />
        More visibility.
        <br />
        <span className="text-brand-orange">More credibility.</span>
      </p>
      <p className="mt-4 text-sm leading-relaxed text-white/65">
        Create content that earns you recognition in the league and beyond.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

const SPOTS = {
  title: { l: "34%", t: "420px", w: "34%", r: -2 },
  polaroid: { l: "1%", t: "20px", w: "22%", r: -6 },
  reel: { l: "25%", t: "0px", w: "15%", r: 4 },
  ticket: { l: "44%", t: "50px", w: "30%", r: -3 },
  checklist: { l: "77%", t: "10px", w: "22%", r: 5 },
  clipping: { l: "1%", t: "500px", w: "31%", r: 3 },
  card: { l: "71%", t: "390px", w: "19%", r: -5 },
} satisfies Record<string, Spot>;

export default function WhyItMatters() {
  const boardRef = useRef<HTMLDivElement>(null);
  const [canDrag, setCanDrag] = useState(false);

  useEffect(() => {
    // Drag only with a mouse on wide screens, so touch scrolling isn't hijacked
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const update = () => setCanDrag(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section id="why" className="relative overflow-hidden bg-brand-grey px-5 py-28">
      {/* board texture */}
      <div className="backing-drift-light absolute inset-0 opacity-70" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <Eyebrow index="03">Why It Matters</Eyebrow>
          <p className="hidden font-hand text-2xl text-brand-ink/60 lg:block">psst — drag the pins around ↓</p>
        </div>

        <div ref={boardRef} className="relative grid gap-12 sm:grid-cols-2 lg:block lg:h-[840px]">
          <Piece spot={SPOTS.title} index={0} board={boardRef} canDrag={canDrag} className="sm:col-span-2">
            <TitleCard />
          </Piece>
          <Piece spot={SPOTS.polaroid} index={1} board={boardRef} canDrag={canDrag}>
            <Polaroid />
          </Piece>
          <Piece spot={SPOTS.reel} index={2} board={boardRef} canDrag={canDrag} maxW="max-w-[15rem]">
            <Reel />
          </Piece>
          <Piece spot={SPOTS.ticket} index={3} board={boardRef} canDrag={canDrag}>
            <Ticket />
          </Piece>
          <Piece spot={SPOTS.checklist} index={4} board={boardRef} canDrag={canDrag}>
            <Checklist />
          </Piece>
          <Piece spot={SPOTS.clipping} index={5} board={boardRef} canDrag={canDrag}>
            <Clipping />
          </Piece>
          <Piece spot={SPOTS.card} index={6} board={boardRef} canDrag={canDrag} maxW="max-w-[16rem]">
            <TradingCard />
          </Piece>
        </div>
      </div>
    </section>
  );
}
