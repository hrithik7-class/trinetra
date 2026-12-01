"use client";

import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Flag, Plus } from "lucide-react";
import { useRef, useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { WHATSAPP_URL } from "@/lib/data";

const FAQS = [
  {
    q: "What does Trinetra Sports do?",
    a: "Trinetra Sports is a sports media, marketing and management agency offering end-to-end solutions for sports leagues, teams, brands and athletes. Our services include social media management, content production, branding, sponsorship acquisition, celebrity management, influencer marketing and digital solutions.",
  },
  {
    q: "What services does Trinetra Sports offer?",
    a: "We offer six core services: sports media and content production, branding and design, marketing strategy, sponsorship and commercial partnerships, celebrity and influencer management, and website and digital solutions.",
  },
  {
    q: "Can Trinetra Sports help us find sponsors for our league or tournament?",
    a: "Yes. We assist sports leagues and tournament organisers with sponsorship acquisition, brand identification, sponsorship proposals, commercial negotiations and partnership development.",
  },
  {
    q: "Do you manage celebrities and influencers for sports events?",
    a: "Yes. We facilitate celebrity appearances, influencer collaborations, athlete associations, brand endorsements and promotional campaigns for sports events and commercial projects.",
  },
  {
    q: "Do you create sponsorship proposals and pitch decks?",
    a: "Yes. We develop professional sponsorship proposals, commercial presentations, partnership packages and brand-specific pitches to help sports properties attract potential sponsors and business partners.",
  },
  {
    q: "Do you develop websites for sports leagues and teams?",
    a: "Yes. We plan and develop digital platforms for sports leagues, teams and sporting events. These can include official websites, player registration portals, team information, fixtures, schedules, galleries and sponsor sections.",
  },
  {
    q: "How can I find sponsors and partners for our league or tournament?",
    a: "Trinetra Sports helps sports leagues and tournament organisers identify potential sponsors, develop sponsorship proposals, create commercial packages and facilitate brand partnerships. We work towards connecting sporting properties with brands that align with their audience and marketing objectives.",
  },
  {
    q: "Who provides the best social media management for sports teams and leagues in India?",
    a: "Trinetra Sports provides sports social media management, including content strategy, matchday coverage, reels, graphics, photography, video production, player features and audience engagement to strengthen the digital presence of sports teams and leagues.",
  },
  {
    q: "Who provides celebrity and influencer management for sports events in India?",
    a: "Trinetra Sports facilitates celebrity appearances, athlete collaborations, influencer marketing campaigns, brand endorsements and promotional partnerships for sports leagues, tournaments, events and brands, subject to talent availability and commercial agreements.",
  },
  {
    q: "Who founded Trinetra Sports?",
    a: "Trinetra Sports was founded by Roushan Kumar with a vision to build an integrated sports and entertainment agency. With experience and involvement across some of the world's biggest sporting leagues, including IPL, ISPL, PKL and other major sports properties, he brings industry knowledge and a strong network across sports, media, talent and commercial partnerships.",
  },
  {
    q: "How can we work with Trinetra Sports?",
    a: "Working with Trinetra Sports is simple. Whether you're a sports league, team, brand, sponsor, celebrity or influencer, you can reach out to our team through our website, email or WhatsApp. Share your requirements with us, and we'll connect with you to discuss the right collaboration, understand your objectives and explore opportunities to work together.",
  },
];

const EASE = [0.19, 1, 0.22, 1] as const;

/** FAQ laid out as a route: a line draws itself down the page with a runner on it, each question is a numbered stop. */
export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const route = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: route, offset: ["start 65%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.6 });
  const runnerTop = useTransform(progress, (v) => `${v * 100}%`);

  return (
    <section id="faq" className="relative overflow-hidden bg-white px-5 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <Eyebrow index="?">FAQ</Eyebrow>
          </div>
          <h2 className="mt-5 font-display text-5xl leading-[0.92] text-brand-ink sm:text-6xl md:text-7xl">
            Got <span className="text-brand-orange">questions?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-brand-muted">
            Follow the route, eleven quick stops. Can&apos;t find yours?{" "}
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="font-semibold text-brand-orange underline-offset-4 hover:underline">
              Say hi on WhatsApp.
            </a>
          </p>
        </Reveal>

        <div className="relative mt-16">
          {/* the route: dashed track + orange line that fills as you scroll, with a runner on the tip */}
          <div className="pointer-events-none absolute top-0 bottom-0 left-5 w-[3px] -translate-x-1/2 lg:left-1/2">
            <div
              className="absolute inset-0"
              style={{ backgroundImage: "repeating-linear-gradient(to bottom, rgba(17,17,17,0.18) 0 8px, transparent 8px 16px)" }}
            />
            <motion.div style={{ scaleY: progress }} className="absolute inset-0 origin-top rounded-full bg-brand-orange shadow-[0_0_14px_#ff6b1a88]" />
            <motion.span
              style={{ top: runnerTop }}
              className="absolute left-1/2 z-20 grid h-5 w-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand-orange shadow-[0_0_0_6px_#ff6b1a33,0_0_24px_#ff6b1a]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
            </motion.span>
          </div>

          <ol ref={route} className="relative space-y-6 lg:space-y-4">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              const left = i % 2 === 0; // desktop: stops alternate either side of the route
              return (
                <li key={f.q} className="relative grid pl-14 lg:grid-cols-2 lg:pl-0">
                  {/* stop marker */}
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-20% 0px" }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className={`absolute top-5 left-5 z-10 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full border-2 font-display text-lg transition-colors duration-500 lg:left-1/2 ${
                      isOpen ? "border-brand-orange bg-brand-orange text-white shadow-[0_0_24px_#ff6b1a88]" : "border-brand-ink bg-white text-brand-ink"
                    }`}
                  >
                    {i + 1}
                  </motion.span>

                  <motion.div
                    initial={{ opacity: 0, x: left ? -40 : 40, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{ duration: 0.8, ease: EASE }}
                    className={left ? "lg:col-start-1 lg:pr-14" : "lg:col-start-2 lg:pl-14"}
                  >
                    <div
                      className={`relative rounded-2xl border bg-white transition-all duration-500 ${
                        isOpen
                          ? "border-brand-orange shadow-[0_20px_50px_-20px_#ff6b1a77]"
                          : "border-brand-ink/15 hover:-translate-y-0.5 hover:border-brand-ink/40 hover:shadow-[0_14px_30px_-18px_#11111155]"
                      }`}
                    >
                      {/* short connector from the card to the stop on desktop */}
                      <span
                        aria-hidden
                        className={`absolute top-[2.15rem] hidden h-[2px] w-14 bg-gradient-to-r lg:block ${
                          left ? "-right-14 from-brand-ink/20 to-transparent" : "-left-14 from-transparent to-brand-ink/20"
                        } ${isOpen ? "!from-brand-orange !to-brand-orange" : ""}`}
                      />
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        className="group flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6"
                      >
                        <span
                          className={`font-display text-xl leading-tight transition-colors sm:text-2xl ${
                            isOpen ? "text-brand-orange" : "text-brand-ink group-hover:text-brand-orange"
                          }`}
                        >
                          {f.q}
                        </span>
                        <span
                          className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                            isOpen ? "rotate-45 border-brand-orange bg-brand-orange text-white" : "border-brand-ink/20 text-brand-ink"
                          }`}
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.45, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <p className="px-5 pb-6 text-[0.95rem] leading-relaxed text-brand-muted sm:px-6">{f.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                </li>
              );
            })}

            {/* finish line */}
            <li className="relative grid pl-14 pt-4 lg:grid-cols-2 lg:pl-0">
              <span className="absolute top-8 left-5 z-10 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full bg-brand-ink text-white lg:left-1/2">
                <Flag className="h-4 w-4" />
              </span>
              <Reveal className="lg:col-span-2 lg:mt-14 lg:text-center">
                <p className="font-display text-3xl text-brand-ink sm:text-4xl">Ready to cross the line?</p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-shimmer mt-4 inline-flex items-center gap-2 rounded-full bg-brand-orange px-7 py-4 font-heading text-lg font-bold tracking-[0.15em] text-white uppercase shadow-[0_0_40px_#ff6b1a55] transition-transform hover:scale-105"
                >
                  <WhatsAppIcon /> Start the conversation
                </a>
              </Reveal>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
