"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CLIENTS } from "@/lib/data";
import { Eyebrow } from "@/components/ui/SectionHeading";

/**
 * "We Worked With" as a team sheet: a ruled grid, one client per cell.
 * Hover sweeps the cell orange and reveals what we did together.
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
            <Eyebrow index="00">We Worked With</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-[0.92] text-brand-ink sm:text-5xl md:text-6xl">
              The team sheet.
            </h2>
          </motion.div>
          <p className="max-w-sm text-sm leading-relaxed text-brand-muted md:text-right">
            Leagues, franchises, fan clubs and brands we&apos;ve created content with — on and off the field.
          </p>
        </div>

        {/* Team sheet grid */}
        <div className="grid grid-cols-2 border-t border-l border-brand-ink/15 lg:grid-cols-4">
          {CLIENTS.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: (i % 4) * 0.08, ease: [0.19, 1, 0.22, 1] }}
              className="group relative flex min-h-44 flex-col justify-between overflow-hidden border-r border-b border-brand-ink/15 p-5 sm:min-h-52 sm:p-6"
            >
              {/* orange sweep */}
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-brand-orange transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)] group-hover:scale-y-100" />

              <div className="relative flex items-start justify-between">
                <span className="font-heading text-xs font-semibold tracking-[0.25em] text-brand-orange tabular-nums transition-colors group-hover:text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="rounded-full border border-brand-ink/15 px-2.5 py-0.5 font-heading text-[11px] font-semibold tracking-[0.2em] text-brand-ink/60 uppercase transition-colors group-hover:border-white/50 group-hover:text-white">
                  {c.type}
                </span>
              </div>

              <div className="relative">
                <p className="font-display text-2xl leading-[0.95] text-brand-ink transition-colors duration-300 group-hover:text-white sm:text-3xl lg:text-4xl">
                  {c.name}
                </p>
                <p className="mt-0 flex max-h-0 items-center gap-1 overflow-hidden text-xs font-medium text-white opacity-0 transition-all duration-500 group-hover:mt-2 group-hover:max-h-10 group-hover:opacity-100 sm:text-sm">
                  {c.note} <ArrowUpRight className="h-4 w-4 shrink-0" />
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
