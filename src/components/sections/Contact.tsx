"use client";

import { AnimatePresence, motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, CheckCheck, Paperclip, Phone, SendHorizontal, Smile, Video } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type PointerEvent } from "react";
import { WHATSAPP_NUMBER } from "@/lib/data";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { Eyebrow, Underline } from "@/components/ui/SectionHeading";

type Msg = { id: number; from: "tm" | "me"; text: string; at: string };

const QUICK = ["Branding & Design", "Social Media", "Website", "Full package"];

const waLink = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
const time = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

/* ------------------------------------------------------------------ */
/* Magnetic "Say Hi" button with rotating text ring                    */
/* ------------------------------------------------------------------ */

function MagneticHi({ href }: { href: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 14 });
  const sy = useSpring(y, { stiffness: 180, damping: 14 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.35);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div onPointerMove={onMove} onPointerLeave={reset} className="relative grid h-56 w-56 place-items-center">
      {/* rotating ring text */}
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-[spin_14s_linear_infinite]" aria-hidden>
        <defs>
          <path id="ring" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
        </defs>
        <text className="fill-white/70 font-heading text-[17px] tracking-[0.32em] uppercase">
          <textPath href="#ring">Send a hi on whatsapp • Send a hi on whatsapp •</textPath>
        </text>
      </svg>
      <motion.a
        href={href}
        target="_blank"
        rel="noreferrer"
        style={{ x: sx, y: sy }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="group relative grid h-32 w-32 place-items-center overflow-hidden rounded-full bg-brand-orange text-white shadow-[0_0_60px_#ff6b1a88]"
      >
        <span className="absolute inset-0 translate-y-full rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)] group-hover:translate-y-0" />
        <span className="relative flex flex-col items-center font-display text-3xl leading-none transition-colors duration-300 group-hover:text-brand-orange">
          <WhatsAppIcon className="mb-1 h-7 w-7" />
          Say Hi
        </span>
      </motion.a>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* WhatsApp chat simulator                                             */
/* ------------------------------------------------------------------ */

function ChatWindow({ onComposed }: { onComposed: (text: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const idRef = useRef(0);

  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [stage, setStage] = useState<"intro" | "ask" | "done">("intro");
  const [draft, setDraft] = useState("");
  const [finalText, setFinalText] = useState("");

  const push = (from: Msg["from"], text: string) => setMsgs((m) => [...m, { id: idRef.current++, from, text, at: time() }]);

  /** Show the typing indicator, then deliver a message from Trinetra. */
  const reply = (text: string, delay = 1100) =>
    new Promise<void>((res) => {
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        push("tm", text);
        res();
      }, delay);
    });

  // Intro sequence once visible
  useEffect(() => {
    if (!inView) return;
    let cancelled = false;
    (async () => {
      await reply("Hey there 👋 This is Trinetra Sports.", 900);
      if (cancelled) return;
      await reply("We'll schedule a quick call to show how we can level up your team's presence.");
      if (cancelled) return;
      await reply("What would you like help with?", 900);
      if (!cancelled) setStage("ask");
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  // Keep the latest message in view
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  const send = async (text: string) => {
    const t = text.trim();
    if (!t || stage === "done") return;
    push("me", t);
    setDraft("");
    setStage("done");
    const composed = `Hi Trinetra Sports! ${t}`;
    setFinalText(composed);
    onComposed(composed);
    await reply("Love it 🔥 Tap below and your message will be waiting in WhatsApp.");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(draft);
  };

  return (
    <div ref={ref} className="relative w-full max-w-md">
      {/* glow */}
      <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-brand-orange/25 blur-3xl" />

      <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b141a] shadow-2xl">
        {/* Header */}
        <div className="flex items-center gap-3 bg-[#202c33] px-4 py-3 text-white">
          <span className="relative grid h-10 w-10 place-items-center rounded-full bg-brand-orange font-display text-lg">
            TM
            <span className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-[#202c33] bg-[#25D366]" />
          </span>
          <div className="flex-1 leading-tight">
            <p className="text-sm font-semibold">Trinetra Sports</p>
            <p className="text-[11px] text-[#25D366]">{typing ? "typing…" : "online"}</p>
          </div>
          <Video className="h-5 w-5 text-white/60" />
          <Phone className="h-4 w-4 text-white/60" />
        </div>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="no-scrollbar h-80 space-y-2 overflow-y-auto px-4 py-4"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, #ffffff0d 1px, transparent 0)",
            backgroundSize: "18px 18px",
          }}
        >
          <p className="mx-auto mb-3 w-fit rounded-md bg-[#182229] px-2 py-1 text-[10px] tracking-wider text-white/50 uppercase">Today</p>
          <AnimatePresence initial={false}>
            {msgs.map((m) => (
              <motion.div
                key={m.id}
                layout
                initial={{ opacity: 0, y: 12, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}
              >
                <span
                  className={`max-w-[80%] rounded-xl px-3 py-2 text-[13px] leading-snug text-white shadow ${
                    m.from === "me" ? "rounded-tr-sm bg-[#005c4b]" : "rounded-tl-sm bg-[#202c33]"
                  }`}
                >
                  {m.text}
                  <span className="mt-0.5 flex items-center justify-end gap-1 text-[9px] text-white/45">
                    {m.at}
                    {m.from === "me" && <CheckCheck className="h-3 w-3 text-[#53bdeb]" />}
                  </span>
                </span>
              </motion.div>
            ))}
            {typing && (
              <motion.div key="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex">
                <span className="flex gap-1 rounded-xl rounded-tl-sm bg-[#202c33] px-3 py-3">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="h-1.5 w-1.5 rounded-full bg-white/60"
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 0.6, delay: i * 0.12, repeat: Infinity }}
                    />
                  ))}
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quick replies */}
          <AnimatePresence>
            {stage === "ask" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="flex flex-wrap justify-end gap-2 pt-2"
              >
                {QUICK.map((q) => (
                  <button
                    key={q}
                    onClick={() => send(`I'm interested in ${q}.`)}
                    className="rounded-full border border-[#25D366]/50 px-3 py-1.5 text-xs font-medium text-[#25D366] transition-colors hover:bg-[#25D366] hover:text-[#0b141a]"
                  >
                    {q}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Final CTA inside the chat */}
          <AnimatePresence>
            {stage === "done" && !typing && finalText && (
              <motion.a
                href={waLink(finalText)}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="btn-shimmer mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-[#0b141a]"
              >
                <WhatsAppIcon className="h-4 w-4" /> Continue on WhatsApp <ArrowUpRight className="h-4 w-4" />
              </motion.a>
            )}
          </AnimatePresence>
        </div>

        {/* Composer */}
        <form onSubmit={onSubmit} className="flex items-center gap-2 bg-[#202c33] px-3 py-2.5">
          <Smile className="h-5 w-5 shrink-0 text-white/50" />
          <Paperclip className="h-5 w-5 shrink-0 text-white/50" />
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            disabled={stage === "done"}
            placeholder={stage === "done" ? "Continue on WhatsApp ↑" : "Type your 'Hi'…"}
            aria-label="Type a message"
            className="min-w-0 flex-1 rounded-full bg-[#2a3942] px-4 py-2 text-sm text-white placeholder:text-white/40 focus:ring-2 focus:ring-[#25D366]/50 focus:outline-none disabled:opacity-60"
          />
          <button
            type="submit"
            aria-label="Send"
            disabled={!draft.trim() || stage === "done"}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#25D366] text-[#0b141a] transition-transform enabled:hover:scale-110 disabled:opacity-40"
          >
            <SendHorizontal className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

function Marquee({ reverse = false }: { reverse?: boolean }) {
  const words = Array.from({ length: 6 }, () => "Drop us a ‘Hi’ —");
  return (
    <div className="flex overflow-hidden whitespace-nowrap select-none" aria-hidden>
      <div className={`flex shrink-0 ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
        {[...words, ...words].map((w, i) => (
          <span
            key={i}
            className={`px-6 font-display text-[9rem] leading-none sm:text-[12rem] ${
              i % 2 ? "text-brand-orange/[0.07]" : "text-transparent [-webkit-text-stroke:1.5px_#ffffff14]"
            }`}
          >
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Contact() {
  const [composed, setComposed] = useState("Hi Trinetra Sports!");

  return (
    <section id="contact" className="relative bg-white px-3 py-16 sm:px-5 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-brand-ink text-white"
      >
        {/* Background marquee */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-4 opacity-90">
          <Marquee />
          <Marquee reverse />
        </div>
        <div className="ambient-glow pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full glow scale-150 text-brand-orange/40" />

        <div className="relative grid items-center gap-14 px-6 py-16 sm:px-12 lg:grid-cols-[1.1fr_1fr] lg:py-24">
          {/* Copy + magnetic button */}
          <div>
            <Eyebrow index="05" dark>
              Start a Conversation
            </Eyebrow>
            <h2 className="mt-6 font-display text-6xl leading-[0.88] sm:text-7xl md:text-8xl">
              Drop us a <Underline>&lsquo;Hi&rsquo;</Underline>
              <br />
              on WhatsApp.
            </h2>
            <p className="mt-6 max-w-md text-lg text-brand-silver">
              We&apos;ll schedule a quick call to show how we can level up your team&apos;s presence. Try it — say hi in
              the chat.
            </p>

            <div className="mt-8 flex items-center gap-6">
              <MagneticHi href={waLink(composed)} />
              <ul className="hidden space-y-2 text-sm text-brand-silver sm:block">
                {["No forms, no waiting", "Quick discovery call", "Plan tailored to your team"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <CheckCheck className="h-4 w-4 text-[#25D366]" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Chat */}
          <div className="flex justify-center lg:justify-end">
            <ChatWindow onComposed={setComposed} />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
