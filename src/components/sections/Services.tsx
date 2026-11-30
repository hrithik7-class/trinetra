"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useVelocity } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { useRef, useState, type PointerEvent } from "react";
import { SERVICES, SCHEDULE_URL } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import SectionHeading, { Underline } from "@/components/ui/SectionHeading";

/* ------------------------------------------------------------------ */
/* Per-service media + deliverables (deliverables come from the copy)  */
/* ------------------------------------------------------------------ */

type Media = { kind: "image" | "video"; src: string; poster?: string; vertical?: boolean };

const EXTRA: { media: Media; deliverables: string[] }[] = [
  {
    media: { kind: "image", src: "/media/img/team-cheer.jpg" },
    deliverables: ["Logo design", "Brand kit", "Pitch deck"],
  },
  {
    media: { kind: "video", src: "/media/video/reel-freestyle.mp4", poster: "/media/img/reel-freestyle-poster.jpg", vertical: true },
    deliverables: ["Reels", "Edits", "Posts"],
  },
  {
    media: { kind: "video", src: "/media/video/shoot-bts.mp4", poster: "/media/img/shoot-bts-poster.jpg" },
    deliverables: ["Celebrity management", "Influencer campaigns", "Brand ambassadors"],
  },
  {
    media: { kind: "video", src: "/media/video/stadium-yellow.mp4", poster: "/media/img/stadium-yellow.jpg" },
    deliverables: ["Sponsor decks", "Partnerships", "Activations"],
  },
  {
    media: { kind: "video", src: "/media/video/crowd-cheering.mp4", poster: "/media/img/crowd-cheering-poster.jpg" },
    deliverables: ["Content planning", "Campaigns", "Growth strategy"],
  },
  {
    media: { kind: "image", src: "/media/img/stadium-aerial.jpg" },
    deliverables: ["Websites", "Schedules", "Galleries", "Sponsor pages"],
  },
];

function MediaFill({ media, alt }: { media: Media; alt: string }) {
  return media.kind === "video" ? (
    <video
      src={media.src}
      poster={media.poster}
      autoPlay
      muted
      loop
      playsInline
      aria-hidden
      className="absolute inset-0 h-full w-full object-cover"
    />
  ) : (
    <Image src={media.src} alt={alt} fill sizes="360px" className="object-cover" />
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function Services() {
  const listRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [openRow, setOpenRow] = useState<number | null>(0); // mobile accordion

  // Cursor-following preview with spring + tilt from horizontal velocity
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 28, mass: 0.6 });
  const y = useSpring(my, { stiffness: 260, damping: 28, mass: 0.6 });
  const vx = useVelocity(x);
  const rotate = useTransform(vx, [-1500, 0, 1500], [-10, 0, 10], { clamp: true });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = listRef.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  const active = hovered !== null ? EXTRA[hovered].media : null;

  return (
    <section id="services" className="relative overflow-hidden bg-white px-5 py-28">
      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading index="01" label="What We Do" className="max-w-2xl">
            We shape how your
            <br />
            brand is <Underline>seen.</Underline>
          </SectionHeading>
          <Reveal delay={0.1} className="max-w-sm">
            <p className="text-brand-muted">
              From consistent branding to high-impact visuals, we give you the content muscle to match your game.
            </p>
            <a
              href={SCHEDULE_URL}
              className="btn-shimmer mt-5 inline-flex items-center gap-2 rounded-full bg-brand-ink px-6 py-3 font-heading text-lg tracking-wider text-white uppercase transition-colors hover:bg-brand-orange"
            >
              Start a project <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        {/* Editorial service list */}
        <div
          ref={listRef}
          onPointerMove={onMove}
          onPointerLeave={() => setHovered(null)}
          className="relative border-t border-brand-ink"
        >
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            const extra = EXTRA[i];
            const isOpen = openRow === i;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: i * 0.06, ease: [0.19, 1, 0.22, 1] }}
                onPointerEnter={() => setHovered(i)}
                className="group relative border-b border-brand-ink/15"
              >
                {/* dark sweep on hover (desktop) */}
                <span className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-brand-ink transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)] lg:group-hover:scale-y-100" />

                <button
                  type="button"
                  onClick={() => setOpenRow(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="relative grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-7 text-left sm:gap-8 lg:grid-cols-[80px_1.3fr_1fr_auto] lg:py-9 lg:pr-4 lg:pl-2"
                >
                  {/* index */}
                  <span className="font-heading text-sm font-semibold tracking-[0.25em] text-brand-orange tabular-nums">
                    {s.tag}
                  </span>

                  {/* title */}
                  <span className="flex items-center gap-4 transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)] lg:group-hover:translate-x-4">
                    <Icon className="hidden h-7 w-7 shrink-0 text-brand-orange opacity-0 transition-opacity duration-300 lg:block lg:group-hover:opacity-100" />
                    <span className="font-display text-4xl leading-[0.95] text-brand-ink transition-colors duration-300 sm:text-5xl lg:text-6xl lg:group-hover:text-white">
                      {s.title}
                    </span>
                  </span>

                  {/* description + deliverables (desktop) */}
                  <span className="hidden lg:block">
                    <span className="block text-sm leading-relaxed text-brand-muted transition-colors duration-300 lg:group-hover:text-white/70">
                      {s.description}
                    </span>
                    <span className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                      {extra.deliverables.map((d) => (
                        <span
                          key={d}
                          className="font-heading text-xs font-semibold tracking-[0.2em] text-brand-ink/70 uppercase transition-colors duration-300 lg:group-hover:text-brand-orange"
                        >
                          / {d}
                        </span>
                      ))}
                    </span>
                  </span>

                  {/* action */}
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-full border transition-all duration-500 ${
                      isOpen ? "rotate-45 border-brand-orange bg-brand-orange text-white" : "border-brand-ink/20 text-brand-ink"
                    } lg:rotate-0 lg:border-brand-ink/20 lg:bg-transparent lg:text-brand-ink lg:group-hover:-rotate-45 lg:group-hover:border-brand-orange lg:group-hover:bg-brand-orange lg:group-hover:text-white`}
                  >
                    <Plus className="h-5 w-5 lg:hidden" />
                    <ArrowUpRight className="hidden h-5 w-5 lg:block" />
                  </span>
                </button>

                {/* Mobile / tablet expanded content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
                      className="overflow-hidden lg:hidden"
                    >
                      <div className="grid gap-5 pb-8 sm:grid-cols-[1fr_1.2fr] sm:items-center">
                        <div className={`relative overflow-hidden rounded-2xl bg-brand-ink ${extra.media.vertical ? "aspect-[4/5]" : "aspect-video"}`}>
                          <MediaFill media={extra.media} alt={s.title} />
                        </div>
                        <div>
                          <p className="text-brand-muted">{s.description}</p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {extra.deliverables.map((d) => (
                              <span
                                key={d}
                                className="rounded-full border border-brand-ink/15 px-3 py-1 font-heading text-xs font-semibold tracking-[0.15em] text-brand-ink uppercase"
                              >
                                {d}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}

          {/* Floating cursor preview (desktop only) */}
          <motion.div
            aria-hidden
            style={{ x, y, rotate }}
            className="pointer-events-none absolute top-0 left-0 z-20 hidden lg:block"
          >
            <AnimatePresence>
              {active && hovered !== null && (
                <motion.div
                  key={hovered}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border-4 border-white bg-brand-ink shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] ${
                    active.vertical ? "h-[340px] w-[200px]" : "h-[230px] w-[340px]"
                  }`}
                >
                  <MediaFill media={active} alt={SERVICES[hovered].title} />
                  <span className="absolute bottom-3 left-3 rounded-full bg-brand-orange px-3 py-1 font-heading text-xs font-semibold tracking-[0.2em] text-white uppercase">
                    {SERVICES[hovered].title}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Closing line */}
        <Reveal className="mt-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="max-w-xl text-brand-muted">
            Need one service or the full playbook? We build a package around your season, your league and your goals.
          </p>
          <a
            href={SCHEDULE_URL}
            className="group inline-flex items-center gap-2 font-heading text-lg font-semibold tracking-[0.15em] text-brand-ink uppercase"
          >
            <span className="relative">
              Build my package
              <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-brand-orange transition-transform duration-500 group-hover:scale-x-100" />
            </span>
            <ArrowUpRight className="h-5 w-5 text-brand-orange transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
