import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import Reveal from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { SCHEDULE_URL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Talent Management | Trinetra Sports",
  description:
    "Celebrity and influencer management — meaningful connections between celebrities, athletes, influencers, brands and sporting events.",
};

const OFFERINGS = [
  { title: "Appearances", text: "Celebrities, athletes and influencers at your events, launches and matchdays." },
  { title: "Collaborations", text: "Creative partnerships between talent and brands that audiences actually care about." },
  { title: "Endorsements", text: "The right face for your brand, matched to your audience and your goals." },
  { title: "Promotional partnerships", text: "Campaigns that put the right talent behind your property, league or product." },
];

export default function TalentPage() {
  return (
    <>
      <Navbar />
      <main className="bg-brand-ink text-white">
        <section className="relative overflow-hidden px-5 pt-40 pb-20">
          <div className="ambient-glow absolute -top-40 left-1/3 h-[480px] w-[480px] rounded-full glow scale-150 text-brand-orange/20" />
          <div className="relative mx-auto max-w-7xl">
            <Reveal>
              <Eyebrow index="+" dark>
                Talent Management
              </Eyebrow>
              <h1 className="mt-5 max-w-4xl font-display text-6xl leading-[0.9] sm:text-7xl md:text-8xl">
                The right talent. The right <span className="text-brand-orange">opportunities.</span>
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl">
                We facilitate meaningful connections between celebrities, athletes, influencers, brands and sporting events through
                appearances, collaborations, endorsements and promotional partnerships.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="px-5 pb-24">
          <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2">
            {OFFERINGS.map((o, i) => (
              <Reveal key={o.title} delay={(i % 2) * 0.1}>
                <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-colors hover:border-brand-orange/50">
                  <h2 className="font-display text-3xl">
                    <span className="mr-2 text-brand-orange">0{i + 1}</span>
                    {o.title}
                  </h2>
                  <p className="mt-3 text-white/65">{o.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mx-auto mt-14 flex max-w-7xl flex-wrap items-center gap-4">
            <a
              href={SCHEDULE_URL}
              className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-brand-orange px-7 py-4 font-heading text-lg font-bold tracking-[0.15em] uppercase shadow-[0_0_40px_#ff6b1a66] transition-all hover:scale-105 hover:bg-brand-orange-dark"
            >
              Enquire about talent <ArrowUpRight className="h-5 w-5" />
            </a>
            <Link href="/" className="font-heading text-lg tracking-[0.15em] text-white/70 uppercase transition-colors hover:text-white">
              ← Back to home
            </Link>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
