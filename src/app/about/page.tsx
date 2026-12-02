import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Handshake, Megaphone, TrendingUp, Users } from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Reveal from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { SCHEDULE_URL, TEAM } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us | Trinetra Sports",
  description:
    "The people behind Trinetra — we bring together sports, brands, talent and audiences through strategic media, marketing, sponsorships and management.",
};

const PILLARS = [
  { icon: Handshake, title: "Connect", text: "Sports, brands, talent and audiences brought together in one place." },
  { icon: Megaphone, title: "Create", text: "Strategic media, content and marketing that tell your story." },
  { icon: TrendingUp, title: "Grow", text: "Sponsorships, partnerships and management that go beyond the game." },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="bg-brand-ink text-white">
        {/* Intro */}
        <section className="relative overflow-hidden px-5 pt-40 pb-20">
          <div className="ambient-glow absolute -top-40 left-1/3 h-[480px] w-[480px] rounded-full glow scale-150 text-brand-orange/20" />
          <div className="relative mx-auto max-w-7xl">
            <Reveal>
              <Eyebrow index="" dark>
                About Us
              </Eyebrow>
              <h1 className="mt-5 max-w-4xl font-display text-6xl leading-[0.9] sm:text-7xl md:text-8xl">
                The people behind <span className="text-brand-orange">Trinetra.</span>
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl">
                More than media. We bring together sports, brands, talent and audiences through strategic media, marketing,
                sponsorships and management — creating opportunities that go beyond the game.
              </p>
            </Reveal>
          </div>
        </section>

        {/* What we do */}
        <section className="px-5 pb-20">
          <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
            {PILLARS.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={i * 0.1}>
                  <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-brand-orange/50">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-orange/15 transition-colors group-hover:bg-brand-orange">
                      <Icon className="h-6 w-6 text-brand-orange transition-colors group-hover:text-white" />
                    </div>
                    <h2 className="mt-5 font-display text-3xl">
                      <span className="mr-2 text-brand-orange">0{i + 1}</span>
                      {p.title}
                    </h2>
                    <p className="mt-2 text-white/65">{p.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Team */}
        <section className="px-5 pb-24">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <h2 className="font-display text-4xl leading-[0.92] sm:text-5xl md:text-6xl">Meet the team.</h2>
            </Reveal>
            {/* phones: swipe sideways through the cards; larger screens: normal grid */}
            <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-4">
              {TEAM.map((m, i) => (
                <Reveal key={i} delay={(i % 4) * 0.08} className="h-auto w-[78%] shrink-0 snap-center sm:w-auto">
                  <div className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-brand-orange/50">
                    <div className="relative grid aspect-[4/5] place-items-center bg-gradient-to-br from-brand-orange/25 via-brand-charcoal to-brand-ink">
                      {m.photo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={m.photo} alt={m.name} className="absolute inset-0 h-full w-full object-cover" />
                      ) : (
                        <span className="font-display text-7xl text-white/20 transition-colors group-hover:text-brand-orange/60">
                          {m.name
                            .replace(/\./g, "")
                            .split(" ")
                            .slice(0, 2)
                            .map((w) => w[0])
                            .join("")
                            .toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      <p className="font-display text-2xl leading-none">{m.name}</p>
                      <p className="mt-1 font-heading text-xs font-semibold tracking-[0.2em] text-brand-orange uppercase">{m.role}</p>
                      {m.bio && <p className="mt-3 text-sm text-white/60">{m.bio}</p>}
                    </div>
                  </div>
                </Reveal>
              ))}

              {/* the rest of the crowd */}
              <Reveal delay={(TEAM.length % 4) * 0.08} className="h-auto w-[78%] shrink-0 snap-center sm:w-auto">
                <div className="group h-full overflow-hidden rounded-2xl border border-brand-orange/40 bg-white/[0.03] transition-colors hover:border-brand-orange">
                  <div className="relative grid aspect-[4/5] place-items-center overflow-hidden bg-gradient-to-br from-brand-orange via-[#ff8a4c] to-brand-orange-dark">
                    <span className="absolute -top-10 -right-10 h-44 w-44 rounded-full bg-white/10" />
                    <span className="absolute -bottom-14 -left-10 h-52 w-52 rounded-full bg-black/10" />
                    <Users className="relative h-24 w-24 text-white transition-transform duration-500 group-hover:scale-110" strokeWidth={1.8} />
                  </div>
                  <div className="p-5">
                    <p className="font-display text-2xl leading-none">And many more</p>
                    <p className="mt-1 font-heading text-xs font-semibold tracking-[0.2em] text-brand-orange uppercase">Behind the scenes</p>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="mt-14 flex flex-wrap items-center gap-4">
              <a
                href={SCHEDULE_URL}
                className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-brand-orange px-7 py-4 font-heading text-lg font-bold tracking-[0.15em] uppercase shadow-[0_0_40px_#ff6b1a66] transition-all hover:scale-105 hover:bg-brand-orange-dark"
              >
                Work with us <ArrowUpRight className="h-5 w-5" />
              </a>
              <Link href="/" className="font-heading text-lg tracking-[0.15em] text-white/70 uppercase transition-colors hover:text-white">
                ← Back to home
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
