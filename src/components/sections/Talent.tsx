"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";

export const TALENT_OFFERINGS = ["Appearances", "Collaborations", "Endorsements", "Promotional partnerships"];

/** Celebrity & influencer management — links through to the dedicated /talent page. */
export default function Talent() {
  return (
    <section id="talent" className="relative overflow-hidden bg-white px-5 py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <div className="relative mx-auto max-w-xl">
            <span className="absolute -bottom-4 -left-4 h-full w-full rounded-[2rem] bg-brand-orange/15" />
            <motion.div
              whileHover={{ scale: 1.02, rotate: 0.6 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="relative aspect-[4/3] overflow-hidden rounded-[2rem]"
            >
              <Image
                src="/media/img/fans-phones.jpg"
                alt="Fans capturing a moment on their phones"
                fill
                sizes="(min-width: 1024px) 560px, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 rounded-full bg-brand-orange px-3 py-1.5 font-heading text-xs font-bold tracking-[0.2em] text-white uppercase">
                Talent & influence
              </span>
            </motion.div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <Eyebrow index="+">Celebrity &amp; Influencer Management</Eyebrow>
            <h2 className="mt-5 font-display text-5xl leading-[0.92] text-brand-ink sm:text-6xl md:text-7xl">
              The right talent.
              <br />
              The right <span className="text-brand-orange">opportunities.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-muted sm:text-lg">
              We facilitate meaningful connections between celebrities, athletes, influencers, brands and sporting events through
              appearances, collaborations, endorsements and promotional partnerships.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="mt-8 flex flex-wrap gap-3">
              {TALENT_OFFERINGS.map((c) => (
                <li
                  key={c}
                  className="rounded-full border border-brand-ink/20 px-4 py-2 font-heading text-sm font-semibold tracking-[0.2em] text-brand-ink/80 uppercase transition-colors hover:border-brand-orange hover:bg-brand-orange hover:text-white"
                >
                  {c}
                </li>
              ))}
            </ul>
            <Link
              href="/talent"
              className="btn-shimmer mt-9 inline-flex items-center gap-2 rounded-full bg-brand-ink px-7 py-4 font-heading text-lg font-bold tracking-[0.15em] text-white uppercase transition-colors hover:bg-brand-orange"
            >
              Explore talent management <ArrowUpRight className="h-5 w-5" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
