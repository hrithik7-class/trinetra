"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Handshake, Megaphone, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  { icon: Handshake, title: "Connect", text: "Sports, brands, talent and audiences brought together in one place." },
  { icon: Megaphone, title: "Create", text: "Strategic media, content and marketing that tell your story." },
  { icon: TrendingUp, title: "Grow", text: "Sponsorships, partnerships and management that go beyond the game." },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["10%", "-30%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-30%", "10%"]);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-brand-grey py-28">
      {/* Giant parallax wordmarks */}
      <motion.p
        style={{ x: x1 }}
        className="pointer-events-none font-display text-[18vw] leading-none whitespace-nowrap text-brand-ink/[0.05]"
      >
        Trinetra Sports • Trinetra Sports
      </motion.p>
      <motion.p
        style={{ x: x2 }}
        className="pointer-events-none -mt-[6vw] font-display text-[18vw] leading-none whitespace-nowrap text-brand-orange/[0.12]"
      >
        Create a Legacy • Create a Legacy
      </motion.p>

      <div className="relative mx-auto -mt-[14vw] max-w-7xl px-5">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              index="04"
              label="About Trinetra"
              intro="We bring together sports, brands, talent and audiences through strategic media, marketing, sponsorships and management — creating opportunities that go beyond the game."
            >
              <span className="block">More than media.</span>
              <span className="mt-4 block text-3xl leading-[1] text-brand-orange sm:text-4xl md:text-5xl">
                We build the connections behind the game.
              </span>
            </SectionHeading>
            <Reveal delay={0.2}>
              <Link
                href="/about"
                className="btn-shimmer mt-8 inline-flex items-center gap-2 rounded-full bg-brand-ink px-7 py-4 font-heading text-lg font-bold tracking-[0.15em] text-white uppercase transition-colors hover:bg-brand-orange"
              >
                The people behind Trinetra <ArrowUpRight className="h-5 w-5" />
              </Link>
            </Reveal>
          </div>

          <div className="relative space-y-5">
            <div className="absolute top-6 bottom-6 left-8 w-px bg-gradient-to-b from-brand-orange via-brand-orange/40 to-transparent" />
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={i * 0.15}>
                  <div className="group relative flex items-start gap-5 rounded-2xl border border-brand-line bg-white p-5 transition-all hover:translate-x-2 hover:border-brand-orange/50 hover:shadow-[0_20px_40px_-20px_#ff6b1a66]">
                    <div className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-brand-ink transition-colors group-hover:bg-brand-orange">
                      <Icon className="h-6 w-6 text-brand-orange transition-colors group-hover:text-white" />
                    </div>
                    <div>
                      <h3 className="font-display text-3xl tracking-wide text-brand-ink">
                        <span className="mr-2 text-brand-orange">0{i + 1}</span>
                        {s.title}
                      </h3>
                      <p className="text-brand-muted">{s.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
