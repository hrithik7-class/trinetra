import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { NAV_LINKS, SOCIALS, WHATSAPP_URL } from "@/lib/data";
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import Logo from "@/components/ui/Logo";

export default function Footer() {
  const socials = [
    { href: SOCIALS.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: SOCIALS.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: WHATSAPP_URL, label: "WhatsApp", Icon: WhatsAppIcon },
  ];

  return (
    <footer className="relative overflow-hidden bg-brand-ink px-5 pt-20 pb-28 md:pb-10 text-white">
      <div className="absolute inset-x-0 top-0 h-1 bg-brand-orange" />
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Logo />
            <h3 className="mt-8 font-display text-5xl leading-[0.95] sm:text-6xl">
              Don&apos;t Just Play the Game.
              <br />
              <span className="text-brand-orange">Create a Legacy.</span>
            </h3>
            <p className="mt-4 max-w-md text-brand-silver">Let&apos;s connect and explore how we can work together.</p>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-xl tracking-[0.25em] text-brand-orange uppercase">Explore</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-brand-silver transition-colors hover:text-brand-orange">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-xl tracking-[0.25em] text-brand-orange uppercase">Get in touch</h4>
            <p className="mb-5 text-sm text-brand-silver">
              We help sports teams, leagues, and brands build a strong digital presence — from strategy and design to
              execution.
            </p>
            <div className="flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-brand-charcoal transition-all hover:-translate-y-1 hover:border-brand-orange hover:bg-brand-orange"
                >
                  <Icon />
                </a>
              ))}
              <Link
                href="/#contact"
                aria-label="Contact"
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-brand-charcoal transition-all hover:-translate-y-1 hover:border-brand-orange hover:bg-brand-orange"
              >
                <Mail className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-brand-silver sm:flex-row">
          <p>© 2026 Trinetra Media. All rights reserved.</p>
          <Link href="/#hero" className="inline-flex items-center gap-2 transition-colors hover:text-brand-orange">
            Back to top <ArrowUp className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
