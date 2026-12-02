"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { SCHEDULE_URL } from "@/lib/data";

const CONNECTS = ["Leagues", "Audiences", "Athletes", "Entertainment"];

/** Commercial partnerships — sponsorships are one of the revenue verticals, so they get their own section. */
export default function Partnerships() {
  return (
    <section id="partnerships" className="relative overflow-hidden bg-brand-ink px-5 py-28 text-white">
      <div className="ambient-glow absolute -top-40 -right-20 h-[460px] w-[460px] rounded-full glow scale-150 text-brand-orange/20" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <Reveal>
            <Eyebrow index="+" dark>
              Commercial Partnerships
            </Eyebrow>
            <h2 className="mt-5 font-display text-5xl leading-[0.92] sm:text-6xl md:text-7xl">
              We connect brands
              <br />
              with the <span className="text-brand-orange">game.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              From identifying the right sporting properties to securing commercial partnerships, we create opportunities that
              connect brands with leagues, audiences, athletes and entertainment.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="mt-8 flex flex-wrap gap-3">
              {CONNECTS.map((c) => (
                <li
                  key={c}
                  className="rounded-full border border-white/20 px-4 py-2 font-heading text-sm font-semibold tracking-[0.2em] text-white/80 uppercase transition-colors hover:border-brand-orange hover:bg-brand-orange hover:text-white"
                >
                  {c}
                </li>
              ))}
            </ul>
            <a
              href={SCHEDULE_URL}
              className="btn-shimmer mt-9 inline-flex items-center gap-2 rounded-full bg-brand-orange px-7 py-4 font-heading text-lg font-bold tracking-[0.15em] uppercase shadow-[0_0_40px_#ff6b1a66] transition-all hover:scale-105 hover:bg-brand-orange-dark"
            >
              Discuss a partnership <ArrowUpRight className="h-5 w-5" />
            </a>
          </Reveal>
        </div>

        {/* image with a slow parallax-ish float and orange frame offset */}
        <Reveal delay={0.1}>
          <div className="relative mx-auto max-w-xl">
            <span className="absolute -right-4 -bottom-4 h-full w-full rounded-[2rem] border-2 border-brand-orange/60" />
            <motion.div
              whileHover={{ scale: 1.02, rotate: -0.6 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="relative aspect-[4/3] overflow-hidden rounded-[2rem]"
            >
              <Image
                src="/media/img/stadium-aerial.jpg"
                alt="Stadium from above"
                fill
                sizes="(min-width: 1024px) 560px, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 rounded-full bg-white px-3 py-1.5 font-heading text-xs font-bold tracking-[0.2em] text-brand-ink uppercase">
                Brands × the game
              </span>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
