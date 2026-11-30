"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS, WHATSAPP_URL } from "@/lib/data";
import Logo from "@/components/ui/Logo";
import { useIntro } from "@/components/intro/IntroContext";

export default function Navbar() {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { done } = useIntro();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > prev && y > 300 && !open);
  });

  return (
    <>
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-brand-orange"
      />
      <motion.header
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
      >
        <nav
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500 ${
            scrolled ? "glass shadow-[0_10px_40px_-12px_#00000066]" : "bg-transparent"
          }`}
        >
          <Link href="/" aria-label="Trinetra Media — home">
            {/* During the intro the real logo is in the centre of the screen; it flies here on finish */}
            {done ? (
              <Logo shared />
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
                  className="group relative font-heading text-xl tracking-wider text-brand-silver uppercase transition-colors hover:text-white"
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

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className={`glass grid h-10 w-10 place-items-center rounded-xl text-white transition-opacity duration-500 md:hidden ${done ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="glass mx-auto mt-2 max-w-7xl rounded-2xl p-5 md:hidden"
            >
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="block border-b border-white/5 py-3 font-heading text-2xl tracking-wider text-white uppercase last:border-0 hover:text-brand-orange"
                >
                  {l.label}
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
