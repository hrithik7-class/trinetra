"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { WHATSAPP_URL } from "@/lib/data";

const FAQS = [
  {
    q: "What does Trinetra Media do?",
    a: "We bring together sports, brands, talent and audiences through strategic media, marketing, sponsorships and management — creating opportunities that go beyond the game.",
  },
  {
    q: "Who do you work with?",
    a: "Leagues, franchises, fan clubs, sporting properties and brands — from major properties to emerging leagues.",
  },
  {
    q: "Can you help us find sponsors and partners?",
    a: "Yes. From identifying the right sporting properties to securing commercial partnerships, we connect brands with leagues, audiences, athletes and entertainment.",
  },
  {
    q: "Do you manage celebrities and influencers?",
    a: "We facilitate connections between celebrities, athletes, influencers, brands and sporting events through appearances, collaborations, endorsements and promotional partnerships.",
  },
  {
    q: "Do you also do content, branding and websites?",
    a: "Yes — branding and design, social media content, marketing strategy, and websites and digital solutions, all under one roof.",
  },
  {
    q: "How do we get started?",
    a: "Schedule a quick call or say hi on WhatsApp. We'll learn about your goals and put together a plan tailored to you.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-white px-5 py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <Eyebrow index="?">FAQ</Eyebrow>
          <h2 className="mt-5 font-display text-5xl leading-[0.92] text-brand-ink sm:text-6xl md:text-7xl">
            Got <span className="text-brand-orange">questions?</span>
          </h2>
          <p className="mt-5 max-w-sm text-brand-muted">
            The quick answers. Can&apos;t find yours?{" "}
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="font-semibold text-brand-orange underline-offset-4 hover:underline">
              Say hi on WhatsApp.
            </a>
          </p>
        </Reveal>

        <div className="border-t border-brand-ink">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-brand-ink/15">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-2xl leading-tight text-brand-ink transition-colors group-hover:text-brand-orange sm:text-3xl">
                    {f.q}
                  </span>
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                      isOpen ? "rotate-45 border-brand-orange bg-brand-orange text-white" : "border-brand-ink/20 text-brand-ink"
                    }`}
                  >
                    <Plus className="h-5 w-5" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 text-base leading-relaxed text-brand-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
