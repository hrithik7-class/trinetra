"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useId, useState } from "react";
import { CLIENTS, type Client } from "@/lib/data";
import { Eyebrow } from "@/components/ui/SectionHeading";

/**
 * "Our Playing Field" as a team sheet: a ruled grid, one client per cell.
 * Cells with a logo show it by default, with a few words on what we did. Hover (mouse), tap (touch)
 * or focus (keyboard) sweeps the cell orange, spins the logo a little and circles it with rotating text.
 */
export default function Clients() {
  return (
    <section id="clients" className="relative bg-white px-5 pt-24 pb-20">
      <div className="mx-auto max-w-7xl">
        {/* Header row */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          >
            <Eyebrow index="00">Our Experience</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-[0.92] text-brand-ink sm:text-5xl md:text-6xl">
              Our playing field.
            </h2>
          </motion.div>
          <p className="max-w-sm text-sm leading-relaxed text-brand-muted md:text-right">
            From major sporting properties to emerging leagues and leading brands, our work spans the worlds of sports, media, entertainment and partnerships.
          </p>
        </div>

        {/* Team sheet grid */}
        <div className="grid grid-cols-2 border-t border-l border-brand-ink/15 lg:grid-cols-4">
          {CLIENTS.map((c, i) => (
            <ClientCell key={c.name} client={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ClientCell({ client: c, index: i }: { client: Client; index: number }) {
  const [open, setOpen] = useState(false);
  const ringId = useId();
  const ringText = `${c.name} • ${c.type} • `.toUpperCase();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: (i % 4) * 0.08, ease: [0.19, 1, 0.22, 1] }}
      tabIndex={0}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onClick={(e) => (e.nativeEvent as PointerEvent).pointerType !== "mouse" && setOpen((o) => !o)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      className="relative flex min-h-64 cursor-pointer flex-col justify-between overflow-hidden border-r border-b border-brand-ink/15 p-5 outline-none sm:min-h-72 sm:p-6"
    >
      {/* orange sweep */}
      <span
        className={`absolute inset-0 origin-bottom bg-brand-orange transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)] ${
          open ? "scale-y-100" : "scale-y-0"
        }`}
      />

      <div className="relative flex items-start justify-between">
        <span className={`font-heading text-xs font-semibold tracking-[0.25em] tabular-nums transition-colors ${open ? "text-white" : "text-brand-orange"}`}>
          {String(i + 1).padStart(2, "0")}
        </span>
        <span
          className={`rounded-full border px-2.5 py-0.5 font-heading text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors ${
            open ? "border-white/50 text-white" : "border-brand-ink/15 text-brand-ink/60"
          }`}
        >
          {c.type}
        </span>
      </div>

      {/* logo — always visible; on hover/tap it spins in place and gets a rotating text ring */}
      {c.logo && (
        <div className="pointer-events-none absolute inset-0 grid -translate-y-3 place-items-center">
          <AnimatePresence>
            {open && (
              <motion.svg
                key="ring"
                viewBox="0 0 200 200"
                aria-hidden
                initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.6, transition: { duration: 0.2 } }}
                transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
                className="absolute h-40 w-40 sm:h-44 sm:w-44"
              >
                <motion.g
                  animate={{ rotate: 360 }}
                  transition={{ duration: 14, ease: "linear", repeat: Infinity }}
                  style={{ transformOrigin: "100px 100px" }}
                >
                  <defs>
                    <path id={ringId} d="M100 100 m-86 0 a86 86 0 1 1 172 0 a86 86 0 1 1 -172 0" />
                  </defs>
                  <text fill="white" fontSize="11" fontWeight="700" letterSpacing="3.4" className="font-heading">
                    <textPath href={`#${ringId}`} textLength="530" lengthAdjust="spacing">
                      {ringText.repeat(2)}
                    </textPath>
                  </text>
                </motion.g>
              </motion.svg>
            )}
          </AnimatePresence>

          <motion.div
            animate={open ? { scale: 1.1, rotate: [0, -14, 8, 0] } : { scale: 1, rotate: 0 }}
            transition={open ? { duration: 0.8, ease: [0.19, 1, 0.22, 1] } : { duration: 0.4 }}
            className={`relative grid h-28 w-28 place-items-center rounded-full bg-white transition-shadow duration-500 sm:h-32 sm:w-32 ${
              open ? "shadow-[0_12px_32px_-8px_#00000066]" : "shadow-none"
            }`}
          >
            <Image
              src={c.logo.src}
              alt={`${c.name} logo`}
              width={c.logo.w}
              height={c.logo.h}
              className="max-h-[4.8rem] w-auto max-w-[4.8rem] object-contain sm:max-h-[5.6rem] sm:max-w-[5.6rem]"
              draggable={false}
            />
          </motion.div>
        </div>
      )}

      <div className="relative">
        <p
          className={`font-display leading-[0.95] transition-colors duration-300 ${
            c.logo ? "text-lg sm:text-xl" : "text-2xl sm:text-3xl"
          } ${open ? "text-white" : "text-brand-ink"}`}
        >
          {c.name}
        </p>
        {/* what we did — a few words, always visible on logo cells */}
        <p
          className={`flex items-center gap-1 overflow-hidden text-xs font-medium transition-all duration-500 sm:text-sm ${
            c.logo
              ? `mt-1.5 max-h-16 opacity-100 ${open ? "text-white" : "text-brand-orange"}`
              : open
                ? "mt-2 max-h-16 text-white opacity-100"
                : "mt-0 max-h-0 text-white opacity-0"
          }`}
        >
          {c.note} <ArrowUpRight className="h-4 w-4 shrink-0" />
        </p>
      </div>
    </motion.div>
  );
}
