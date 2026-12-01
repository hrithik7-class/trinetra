"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Film, Layers, Phone, Users } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV_LINKS, WHATSAPP_URL } from "@/lib/data";
import Logo from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { useIntro } from "@/components/intro/IntroContext";

export default function Navbar() {
  const { scrollY, scrollYProgress } = useScroll();
  const [onLight, setOnLight] = useState(false); // is the page behind the logo light-coloured?
  const [active, setActive] = useState("");
  const { done } = useIntro();

  useMotionValueEvent(scrollY, "change", (y) => {
    void y;
    // sample what sits behind the logo and flip the wordmark colour so it never disappears
    const els = document.elementsFromPoint(80, 40);
    for (const el of els) {
      if (el.closest("header")) continue;
      for (let n: Element | null = el; n; n = n.parentElement) {
        const m = getComputedStyle(n).backgroundColor.match(/[\d.]+/g);
        if (m && (m[3] === undefined || +m[3] > 0.5)) {
          setOnLight(0.299 * +m[0] + 0.587 * +m[1] + 0.114 * +m[2] > 150);
          return;
        }
      }
    }
  });

  useEffect(() => {
    const ids = TABS.map((t) => t.href.replace("/#", ""));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`/#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-brand-orange"
      />
      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-0 pt-3 md:px-4 md:pt-4"
      >
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between rounded-none bg-transparent px-2 py-3 md:rounded-2xl md:px-5"
        >
          <Link href="/" aria-label="Trinetra Sports — home">
            {/* During the intro the real logo is in the centre of the screen; it flies here on finish */}
            {done ? (
              <Logo shared light={!onLight} />
            ) : (
              <span className="invisible">
                <Logo />
              </span>
            )}
          </Link>

          <motion.ul
            initial={false}
            animate={{ opacity: done ? 1 : 0, y: done ? 0 : -10 }}
            transition={{ duration: 0.6, delay: done ? 0.5 : 0 }}
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`group relative font-heading text-xl tracking-wider uppercase transition-colors ${
                    onLight ? "text-brand-ink/70 hover:text-brand-ink" : "text-brand-silver hover:text-white"
                  }`}
                >
                  {l.label}
                  <span className="absolute -bottom-0.5 left-0 h-0.5 w-0 bg-brand-orange transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </motion.ul>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className={`btn-shimmer hidden rounded-xl bg-brand-orange px-5 py-2.5 font-heading text-lg tracking-wider text-white uppercase shadow-[0_0_25px_#ff6b1a55] transition-all hover:scale-105 hover:bg-brand-orange-dark md:inline-block ${done ? "opacity-100 delay-500" : "pointer-events-none opacity-0"}`}
          >
            Say Hi
          </a>

        </nav>

      </motion.header>
    
      {/* Mobile: bottom tab bar with WhatsApp in the middle (replaces the hamburger menu) */}
      <motion.nav
        aria-label="Primary"
        initial={false}
        animate={{ y: done ? 0 : 120, opacity: done ? 1 : 0 }}
        transition={{ duration: 0.6, delay: done ? 0.6 : 0, ease: [0.19, 1, 0.22, 1] }}
        className="fixed inset-x-3 bottom-3 z-50 md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <ul className="grid grid-cols-5 border border-white/10 bg-brand-ink/95 backdrop-blur-xl items-end rounded-2xl px-1 shadow-[0_10px_40px_-8px_#000000aa]">
          {TABS.slice(0, 2).map((t) => (
            <Tab key={t.href} tab={t} active={active === t.href} />
          ))}
          <li className="flex justify-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with us on WhatsApp"
              className="relative -mt-6 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_0_28px_#25d36688] ring-4 ring-brand-ink transition-transform active:scale-90"
            >
              <span className="absolute inset-0 animate-ping rounded-full bg-[#25d366]/40 [animation-duration:2.4s]" />
              <span className="relative scale-125">
                <WhatsAppIcon />
              </span>
            </a>
          </li>
          {TABS.slice(2).map((t) => (
            <Tab key={t.href} tab={t} active={active === t.href} />
          ))}
        </ul>
      </motion.nav>
    </>
  );
}

const TABS = [
  { label: "Services", href: "/#services", Icon: Layers },
  { label: "Work", href: "/#work", Icon: Film },
  { label: "About", href: "/#about", Icon: Users },
  { label: "Contact", href: "/#contact", Icon: Phone },
];

function Tab({ tab, active }: { tab: (typeof TABS)[number]; active: boolean }) {
  return (
    <li>
      <a
        href={tab.href}
        className={`flex flex-col items-center gap-0.5 py-2.5 font-heading text-[11px] font-semibold tracking-[0.15em] uppercase transition-colors ${
          active ? "text-brand-orange" : "text-white/70"
        }`}
      >
        <tab.Icon className="h-5 w-5" />
        {tab.label}
      </a>
    </li>
  );
}
