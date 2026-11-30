"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Compass, PenTool, Rocket } from "lucide-react";
import { useRef } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading, { Underline } from "@/components/ui/SectionHeading";

const steps = [
  { icon: Compass, title: "Strategy", text: "Content planning and growth strategy tailored to your team." },
  { icon: PenTool, title: "Design", text: "Brand kits, graphics, player profiles and stat cards." },
  { icon: Rocket, title: "Execution", text: "Reels, shoots, websites and fan activations — delivered." },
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
        Trinetra Media • Trinetra Media
      </motion.p>
      <motion.p
        style={{ x: x2 }}
        className="pointer-events-none -mt-[6vw] font-display text-[18vw] leading-none whitespace-nowrap text-brand-orange/[0.12]"
      >
        Create a Legacy • Create a Legacy
      </motion.p>

      <div className="relative mx-auto -mt-[14vw] max-w-7xl px-5">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <SectionHeading
            index="04"
            label="About Trinetra"
            intro="We help sports teams, leagues and brands build a strong digital presence — from strategy and design through to execution, under one roof."
          >
            The content team
            <br />
            behind your <Underline>team.</Underline>
          </SectionHeading>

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
