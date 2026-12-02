"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Copy, Expand, GripVertical, LayoutGrid, Play, RotateCcw, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState, type DragEvent as ReactDragEvent, type PointerEvent } from "react";
import { WORK, WORK_CATEGORIES, WORK_LAYOUT, WHATSAPP_URL, type WorkItem, type WorkSize } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import SectionHeading, { Underline } from "@/components/ui/SectionHeading";
import AutoVideo from "@/components/ui/AutoVideo";

type Filter = (typeof WORK_CATEGORIES)[number];

/* ------------------------------------------------------------------ */
/* Layout: each size maps to column/row spans.                         */
/* One row unit = half a column width, so the ratios stay true:        */
/*   square 1×2 → 1:1 · reel 1×4 → ~9:16 · portrait 1×3 → 2:3          */
/*   wide 2×2 → ~16:9 · feature 2×4 → 1:1 (big)                        */
/* ------------------------------------------------------------------ */

/** "banner" is internal only: a full-width tile used when a filter leaves a single card. */
type DisplaySize = WorkSize | "banner";

const SPAN: Record<DisplaySize, string> = {
  banner: "col-span-full row-span-4",
  feature: "col-span-2 row-span-4",
  reel: "row-span-4",
  portrait: "row-span-3",
  square: "row-span-2",
  wide: "col-span-2 row-span-2",
};

const RATIO: Record<DisplaySize, string> = {
  banner: "Feature",
  feature: "Feature",
  reel: "9:16",
  portrait: "2:3",
  square: "1:1",
  wide: "16:9",
};

const isVertical = (s: WorkSize) => s === "reel" || s === "portrait";

const SIZE_CYCLE: WorkSize[] = ["feature", "reel", "portrait", "square", "wide"];
const STORAGE_KEY = "trinetra-work-layout-v1";

type Slot = { title: string; size: WorkSize };

/** Default arrangement: WORK_LAYOUT if provided, otherwise WORK's own order/sizes. */
function defaultSlots(): Slot[] {
  const base = WORK.map((w) => ({ title: w.title, size: w.size }));
  return WORK_LAYOUT.length ? mergeSlots(WORK_LAYOUT, base) : base;
}

/** Keep saved order for known items, drop removed ones, append new ones. */
function mergeSlots(saved: Slot[], base: Slot[]): Slot[] {
  const known = new Set(base.map((b) => b.title));
  const kept = saved.filter((s) => known.has(s.title) && SIZE_CYCLE.includes(s.size));
  const keptTitles = new Set(kept.map((k) => k.title));
  return [...kept, ...base.filter((b) => !keptTitles.has(b.title))];
}

/** When a filter leaves only a few cards, stretch them to fill the row. */
function adaptiveSize(count: number, i: number, own: WorkSize): DisplaySize {
  if (count === 1) return "banner";
  if (count === 2) return "feature";
  if (count === 3) return i === 0 ? "feature" : "reel";
  return own;
}

/** Sets grid-auto-rows so one row = (column width − gap) / 2. */
function useRowUnit<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const cs = getComputedStyle(el);
      const cols = cs.gridTemplateColumns.split(" ").filter(Boolean).length || 1;
      const gap = parseFloat(cs.columnGap) || 0;
      const colW = (el.clientWidth - gap * (cols - 1)) / cols;
      el.style.gridAutoRows = `${Math.max(60, (colW - gap) / 2)}px`;
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return ref;
}

/* ------------------------------------------------------------------ */
/* Card                                                                */
/* ------------------------------------------------------------------ */

function WorkCard({
  item,
  size,
  index,
  onOpen,
}: {
  item: WorkItem;
  size: DisplaySize;
  index: number;
  onOpen: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const featured = size === "feature" || size === "banner";
  const small = size === "square";

  const start = () => {
    const v = videoRef.current;
    if (!v) return;
    v.play().then(() => setPlaying(true)).catch(() => {});
  };
  const stop = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
    setPlaying(false);
  };
  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--shine-x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--shine-y", `${e.clientY - r.top}px`);
  };

  return (
    <button
      type="button"
      onClick={onOpen}
      onPointerEnter={featured || !item.video ? undefined : start}
      onPointerLeave={featured || !item.video ? undefined : stop}
      onPointerMove={onMove}
      aria-label={`Open project: ${item.title}`}
      className="group relative block h-full w-full overflow-hidden rounded-2xl bg-brand-ink text-left text-white focus-visible:ring-4 focus-visible:ring-brand-orange/60 focus-visible:outline-none sm:rounded-[1.75rem]"
    >
      {/* Media */}
      {featured && item.video ? (
        <AutoVideo src={item.video} poster={item.image} className="absolute inset-0 transition-transform duration-[1.4s] group-hover:scale-105" />
      ) : (
        <>
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(min-width:1024px) 25vw, 50vw"
            className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
          />
          {item.video && (
            <video
              ref={videoRef}
              src={item.video}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${playing ? "opacity-100" : "opacity-0"}`}
            />
          )}
        </>
      )}

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/20 to-brand-ink/30 opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute inset-0 bg-brand-orange/0 mix-blend-multiply transition-colors duration-500 group-hover:bg-brand-orange/20" />
      <div className="tilt-shine opacity-0 group-hover:opacity-100" />
      <span className="absolute inset-0 rounded-[inherit] ring-1 ring-white/10 ring-inset transition-all duration-500 group-hover:ring-2 group-hover:ring-brand-orange" />

      {/* Top row */}
      <div className="absolute inset-x-3 top-3 z-10 flex items-start justify-between gap-2 sm:inset-x-4 sm:top-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-brand-orange px-2.5 py-0.5 font-heading text-xs tracking-wider uppercase sm:text-sm">{item.tag}</span>
          <span className="rounded-full border border-white/25 bg-white/10 px-2 py-0.5 text-[10px] font-bold tracking-widest backdrop-blur-md">
            {featured && item.video ? (
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" /> LIVE
              </span>
            ) : (
              RATIO[size]
            )}
          </span>
        </div>
        <span className="hidden h-9 w-9 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md transition-all duration-500 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-brand-ink sm:grid">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      {/* Play hint */}
      {!featured && item.video && (
        <span
          className={`absolute top-1/2 left-1/2 z-10 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-white/20 text-white shadow-xl backdrop-blur-md transition-all duration-500 ${
            playing ? "scale-50 opacity-0" : "scale-100 opacity-100 group-hover:scale-110"
          }`}
        >
          <Play className="h-5 w-5 fill-current" />
        </span>
      )}

      {/* Bottom copy */}
      <div className="absolute inset-x-3 bottom-3 z-10 sm:inset-x-5 sm:bottom-5">
        <p className="font-heading text-xs tracking-[0.25em] text-brand-orange uppercase sm:text-sm">
          {String(index + 1).padStart(2, "0")} — {item.client}
        </p>
        <h3
          className={`font-display leading-none tracking-wide ${
            featured ? "text-4xl sm:text-6xl" : small ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
          }`}
        >
          <TitleText item={item} />
        </h3>
        <p
          className={`mt-2 text-xs text-white/80 transition-all duration-500 sm:text-sm ${
            featured
              ? "hidden max-w-lg sm:block"
              : "max-h-0 translate-y-2 overflow-hidden opacity-0 group-hover:max-h-24 group-hover:translate-y-0 group-hover:opacity-100"
          }`}
        >
          {item.caption}
        </p>
      </div>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Lightbox (vertical layout for reels / portrait posts)               */
/* ------------------------------------------------------------------ */

function Lightbox({
  items,
  index,
  onClose,
  onNav,
}: {
  items: WorkItem[];
  index: number;
  onClose: () => void;
  onNav: (dir: 1 | -1) => void;
}) {
  const item = items[index];
  const vertical = isVertical(item.size);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, onNav]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-ink/90 p-4 backdrop-blur-md"
    >
      <motion.div
        key={item.title}
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
        onClick={(e) => e.stopPropagation()}
        className={`grid max-h-[92vh] w-full overflow-hidden rounded-[2rem] bg-white ${
          vertical ? "max-w-3xl md:grid-cols-[auto_1fr]" : "max-w-5xl md:grid-cols-[1.6fr_1fr]"
        }`}
      >
        <div
          className={`relative bg-black ${
            vertical ? "mx-auto aspect-[9/16] h-[55vh] md:h-[80vh] md:max-h-[720px]" : "aspect-video md:aspect-auto md:min-h-[460px]"
          }`}
        >
          {item.video ? (
            <video src={item.video} poster={item.image} autoPlay muted loop playsInline controls className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            <Image src={item.image} alt={item.title} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          )}
        </div>
        <div className="flex flex-col overflow-y-auto p-7">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-brand-orange/10 px-3 py-1 font-heading text-sm tracking-wider text-brand-orange uppercase">
              {item.tag}
            </span>
            <button
              onClick={onClose}
              aria-label="Close"
              className="grid h-10 w-10 place-items-center rounded-full bg-brand-grey text-brand-ink transition-colors hover:bg-brand-ink hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <p className="mt-6 font-heading text-lg tracking-[0.25em] text-brand-muted uppercase">{item.client}</p>
          <h3 className="font-display text-5xl leading-none text-brand-ink"><TitleText item={item} /></h3>
          <p className="mt-4 text-brand-muted">{item.caption}</p>

          <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-brand-grey p-3">
              <dt className="text-xs text-brand-muted">Category</dt>
              <dd className="font-semibold text-brand-ink">{item.category}</dd>
            </div>
            <div className="rounded-xl bg-brand-grey p-3">
              <dt className="text-xs text-brand-muted">Format</dt>
              <dd className="font-semibold text-brand-ink">{RATIO[item.size]}</dd>
            </div>
          </dl>

          <div className="mt-auto flex items-center justify-between pt-8">
            <div className="flex gap-2">
              <button
                onClick={() => onNav(-1)}
                aria-label="Previous project"
                className="grid h-11 w-11 place-items-center rounded-full border border-brand-line text-brand-ink transition-colors hover:border-brand-orange hover:bg-brand-orange hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => onNav(1)}
                aria-label="Next project"
                className="grid h-11 w-11 place-items-center rounded-full border border-brand-line text-brand-ink transition-colors hover:border-brand-orange hover:bg-brand-orange hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <span className="font-heading text-lg tracking-wider text-brand-muted">
              {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/** Project title; the `highlight` part (e.g. a celebrity's name) gets the orange marker underline. */
function TitleText({ item }: { item: WorkItem }) {
  const h = item.highlight;
  const at = h ? item.title.indexOf(h) : -1;
  if (!h || at < 0) return <>{item.title}</>;
  return (
    <>
      {item.title.slice(0, at)}
      <Underline>{h}</Underline>
      {item.title.slice(at + h.length)}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Glass filter bar                                                    */
/* ------------------------------------------------------------------ */

function GlassFilters({ value, onChange }: { value: Filter; onChange: (f: Filter) => void }) {
  return (
    <div className="no-scrollbar max-w-full overflow-x-auto rounded-full">
      <div
        className="relative flex w-max gap-1 rounded-full border border-white/70 bg-white/50 p-1.5 shadow-[0_10px_40px_-10px_rgba(17,17,17,0.25),inset_0_1px_0_rgba(255,255,255,0.9),inset_0_-1px_0_rgba(255,255,255,0.25)] backdrop-blur-2xl backdrop-saturate-150"
        role="tablist"
        aria-label="Filter projects"
      >
        {/* top sheen */}
        <span className="pointer-events-none absolute inset-x-4 top-0 h-1/2 rounded-full bg-gradient-to-b from-white/60 to-transparent" />
        {WORK_CATEGORIES.map((c) => {
          const active = c === value;
          const count = c === "All" ? WORK.length : WORK.filter((w) => w.category === c).length;
          return (
            <button
              key={c}
              role="tab"
              aria-selected={active}
              onClick={() => onChange(c)}
              className={`relative rounded-full px-4 py-2 font-heading text-lg tracking-wider whitespace-nowrap uppercase transition-colors ${
                active ? "text-white" : "text-brand-ink/70 hover:text-brand-ink"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="work-filter"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 overflow-hidden rounded-full border border-white/40 bg-gradient-to-b from-[#ff8a4c] to-brand-orange shadow-[0_8px_22px_-6px_#ff6b1a,inset_0_1px_0_rgba(255,255,255,0.55)]"
                >
                  <span className="absolute inset-x-2 top-0 h-1/2 rounded-full bg-gradient-to-b from-white/45 to-transparent" />
                </motion.span>
              )}
              <span className="relative">
                {c} <sup className={active ? "text-white/85" : "text-brand-orange"}>{count}</sup>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<number | null>(null);
  const gridRef = useRowUnit<HTMLDivElement>();

  /* ---------- arrangement (order + size), saved in this browser ---------- */
  const [slots, setSlots] = useState<Slot[]>(defaultSlots);
  const [canArrange, setCanArrange] = useState(false);
  const [arranging, setArranging] = useState(false);
  const [dragging, setDragging] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const lastOver = useRef<string | null>(null);

  useEffect(() => {
    // Read browser-only state after mount (keeps server and client HTML identical).
    // Arrange tools: always in `next dev`, or on production with ?edit in the URL
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCanArrange(process.env.NODE_ENV !== "production" || new URLSearchParams(window.location.search).has("edit"));
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSlots(mergeSlots(JSON.parse(raw) as Slot[], defaultSlots()));
    } catch {
      /* storage unavailable — keep defaults */
    }
  }, []);

  const save = (next: Slot[]) => {
    setSlots(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  /** Move `from` to the position currently held by `to`. */
  const moveTo = (from: string, to: string) => {
    if (from === to) return;
    const next = [...slots];
    const fi = next.findIndex((s) => s.title === from);
    const ti = next.findIndex((s) => s.title === to);
    if (fi < 0 || ti < 0) return;
    const [moved] = next.splice(fi, 1);
    next.splice(ti, 0, moved);
    save(next);
  };

  /** Nudge a card one place earlier/later among the visible cards. */
  const nudge = (title: string, dir: -1 | 1) => {
    const vi = items.findIndex((it) => it.title === title);
    const target = items[vi + dir];
    if (target) moveTo(title, target.title);
  };

  const cycleSize = (title: string) =>
    save(
      slots.map((s) =>
        s.title === title ? { ...s, size: SIZE_CYCLE[(SIZE_CYCLE.indexOf(s.size) + 1) % SIZE_CYCLE.length] } : s,
      ),
    );

  const reset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setSlots(defaultSlots());
  };

  const copyLayout = async () => {
    const code = `export const WORK_LAYOUT: { title: string; size: WorkSize }[] = [\n${slots
      .map((s) => `  { title: ${JSON.stringify(s.title)}, size: "${s.size}" },`)
      .join("\n")}\n];`;
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      window.prompt("Copy this into src/lib/data.ts", code);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  /* ---------- visible items: arranged order → filter → adaptive sizes ---------- */
  const items = (() => {
    const byTitle = new Map(WORK.map((w) => [w.title, w]));
    const ordered = slots
      .map((s) => {
        const w = byTitle.get(s.title);
        return w ? { ...w, size: s.size } : null;
      })
      .filter((w): w is WorkItem => w !== null);
    return filter === "All" ? ordered : ordered.filter((w) => w.category === filter);
  })();

  const displaySize = (i: number, own: WorkSize): DisplaySize =>
    filter !== "All" && !arranging ? adaptiveSize(items.length, i, own) : own;

  // React Compiler memoizes these automatically
  const close = () => setOpen(null);
  const nav = (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length));

  return (
    <section id="work" className="relative overflow-clip bg-brand-grey px-3 py-28 sm:px-5">
      <div className="backing-drift-light absolute inset-0 opacity-60" />
      {/* colour blobs give the glass something to blur */}
      <div className="ambient-glow pointer-events-none absolute top-40 right-[10%] h-72 w-72 rounded-full glow scale-150 text-brand-orange/30" />
      <div className="ambient-glow pointer-events-none absolute top-64 left-[30%] h-56 w-56 rounded-full glow scale-150 text-amber-300/30 [animation-delay:-5s]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <SectionHeading
          index="02"
          label="Selected Work"
          className="mb-8 max-w-3xl px-2"
          intro="From sporting moments to brand partnerships, we create experiences, campaigns and content that move audiences."
        >
          Our work.
          <br />
          <Underline>Our impact.</Underline>
        </SectionHeading>

        {/* Sticky glass filter bar — floats over the reels while scrolling */}
        <div className="sticky top-24 z-30 mb-6 flex flex-wrap items-center justify-center gap-2 px-2 lg:justify-end">
          <GlassFilters value={filter} onChange={setFilter} />
          {canArrange && (
            <button
              onClick={() => setArranging((a) => !a)}
              aria-pressed={arranging}
              className={`flex items-center gap-2 rounded-full border px-4 py-3 font-heading text-lg tracking-wider uppercase shadow-[0_10px_40px_-10px_rgba(17,17,17,0.25)] backdrop-blur-2xl transition-colors ${
                arranging
                  ? "border-brand-ink bg-brand-ink text-white"
                  : "border-white/70 bg-white/50 text-brand-ink hover:bg-white/80"
              }`}
            >
              {arranging ? <Check className="h-4 w-4" /> : <LayoutGrid className="h-4 w-4" />}
              {arranging ? "Done" : "Arrange"}
            </button>
          )}
        </div>

        {/* Arrange toolbar */}
        <AnimatePresence>
          {arranging && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              className="overflow-hidden px-2"
            >
              <div className="mb-6 flex flex-col items-start justify-between gap-3 rounded-2xl border border-dashed border-brand-orange/50 bg-brand-orange/5 p-4 sm:flex-row sm:items-center">
                <p className="text-sm text-brand-ink/80">
                  <b className="text-brand-ink">Arrange mode:</b> drag a card onto another to move it, use ← → to nudge,
                  click the size badge to change its shape. Saved in this browser.
                </p>
                <div className="flex shrink-0 gap-2">
                  <button
                    onClick={reset}
                    className="flex items-center gap-1.5 rounded-full border border-brand-line bg-white px-3 py-2 text-xs font-semibold text-brand-ink hover:border-brand-ink"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Reset
                  </button>
                  <button
                    onClick={copyLayout}
                    className="flex items-center gap-1.5 rounded-full bg-brand-orange px-3 py-2 text-xs font-semibold text-white hover:bg-brand-orange-dark"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? "Copied!" : "Copy layout"}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reels grid */}
        <motion.div
          ref={gridRef}
          layout
          className="grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => {
              const size = displaySize(i, item.size);
              const isDragged = dragging === item.title;
              return (
                <motion.div
                  key={item.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 30 }}
                  animate={{ opacity: isDragged ? 0.45 : 1, scale: isDragged ? 0.96 : 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
                  className={`relative ${SPAN[size]} ${arranging ? "cursor-grab active:cursor-grabbing" : ""}`}
                  draggable={arranging}
                  onDragStartCapture={(e: ReactDragEvent) => {
                    if (!arranging) return;
                    e.dataTransfer.effectAllowed = "move";
                    e.dataTransfer.setData("text/plain", item.title);
                    setDragging(item.title);
                    lastOver.current = null;
                  }}
                  onDragOverCapture={(e: ReactDragEvent) => {
                    if (!arranging || !dragging) return;
                    e.preventDefault();
                    if (dragging !== item.title && lastOver.current !== item.title) {
                      lastOver.current = item.title;
                      moveTo(dragging, item.title);
                    }
                  }}
                  onDropCapture={(e: ReactDragEvent) => e.preventDefault()}
                  onDragEndCapture={() => {
                    setDragging(null);
                    lastOver.current = null;
                  }}
                >
                  <div className={arranging ? "pointer-events-none h-full" : "h-full"}>
                    <WorkCard item={item} size={size} index={i} onOpen={() => setOpen(i)} />
                  </div>

                  {/* Arrange controls */}
                  {arranging && (
                    <div className="absolute inset-0 z-20 rounded-2xl ring-2 ring-brand-orange ring-offset-2 ring-offset-brand-grey sm:rounded-[1.75rem]">
                      <div className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-1 rounded-full border border-white/40 bg-brand-ink/70 p-1 text-white backdrop-blur-md">
                        <span className="grid h-8 w-8 place-items-center" title="Drag to move">
                          <GripVertical className="h-4 w-4" />
                        </span>
                        <button
                          onClick={() => cycleSize(item.title)}
                          title="Change shape"
                          className="rounded-full bg-brand-orange px-3 py-1 font-heading text-sm tracking-wider uppercase hover:bg-brand-orange-dark"
                        >
                          {RATIO[item.size]} ↻
                        </button>
                        <span className="flex">
                          <button
                            onClick={() => nudge(item.title, -1)}
                            disabled={i === 0}
                            aria-label="Move earlier"
                            className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/20 disabled:opacity-30"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => nudge(item.title, 1)}
                            disabled={i === items.length - 1}
                            aria-label="Move later"
                            className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/20 disabled:opacity-30"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </span>
                      </div>
                      <span className="absolute top-2 left-2 grid h-8 w-8 place-items-center rounded-full bg-brand-orange font-display text-lg text-white">
                        {i + 1}
                      </span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Footer strip */}
        <Reveal className="mt-10">
          <div className="flex flex-col items-center justify-between gap-5 rounded-[1.75rem] bg-brand-ink p-6 text-white sm:flex-row sm:px-8">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-orange">
                <Expand className="h-6 w-6" />
              </span>
              <div>
                <p className="font-display text-3xl leading-none">Your team could be next</p>
                <p className="text-sm text-brand-silver">Click any project to watch it full-size.</p>
              </div>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3 font-heading text-lg tracking-wider uppercase transition-colors hover:bg-brand-orange-dark"
            >
              Start your project <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {open !== null && items[open] && <Lightbox items={items} index={open} onClose={close} onNav={nav} />}
      </AnimatePresence>
    </section>
  );
}
