import type { Metadata } from "next";
import { Barlow_Condensed, Big_Shoulders, Caveat, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Display: stadium-signage grotesk for headlines. Labels: broadcast-style condensed.
const display = Big_Shoulders({ weight: ["700", "800", "900"], subsets: ["latin"], variable: "--font-display-face" });
const label = Barlow_Condensed({ weight: ["500", "600", "700"], subsets: ["latin"], variable: "--font-label-face" });
// Handwritten notes on the mood board only
const hand = Caveat({ weight: ["600", "700"], subsets: ["latin"], variable: "--font-hand-face" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: "Trinetra Sports | Content for Teams & Leagues",
  description:
    "We craft the branding of teams and leagues through bold, smart, and standout content — branding, social media, websites, marketing, fan engagement and video.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${label.variable} ${hand.variable} ${jakarta.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("trinetra-intro-seen"))document.documentElement.setAttribute("data-intro-seen","1")}catch(e){}`,
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
