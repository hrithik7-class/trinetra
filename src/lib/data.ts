import type { LucideIcon } from "lucide-react";
import {
  Palette,
  Smartphone,
  MonitorSmartphone,
  LineChart,
  Users,
  Clapperboard,
  Sparkles,
  TrendingUp,
  Handshake,
  CalendarCheck,
  BadgeCheck,
  Star,
} from "lucide-react";

// TODO: replace with the real WhatsApp number (international format, digits only).
export const WHATSAPP_NUMBER = "910000000000";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Trinetra Media!")}`;
export const SCHEDULE_URL = "#contact";

export const SOCIALS = {
  instagram: "https://www.instagram.com/sportsdistrict58/",
  linkedin: "https://www.linkedin.com/company/sports-district-58/",
};

export const NAV_LINKS = [
  { label: "Our Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "About Us", href: "#about" },
  { label: "Contact Us", href: "#contact" },
];

// Clients shown in the "We Worked With" team sheet. `note` = what we did together (from the work captions).
export const CLIENTS: { name: string; type: string; note: string }[] = [
  { name: "ISPL T10", type: "League", note: "Event coverage & season wrap-up" },
  { name: "Kolkata Knight Riders", type: "Franchise", note: "Player features & partner content" },
  { name: "LLC Ten10", type: "League", note: "Live action coverage" },
  { name: "Caribbean Premier League", type: "League", note: "Fan assembly before the final" },
  { name: "12th Knight", type: "Fan Club", note: "Fan engagement & matchday content" },
  { name: "Hitter Bat", type: "Brand", note: "Giveaway campaign" },
  { name: "Six5Six Sport", type: "Brand", note: "Jersey partnership content" },
  { name: "Runs to Roots", type: "Initiative", note: "Community initiative with KKR" },
];

export type Service = { title: string; description: string; icon: LucideIcon; tag: string };

export const SERVICES: Service[] = [
  {
    title: "Branding & Design",
    description:
      "Logo designs, pitch deck to brand kits, we create the visual foundation your team can grow with.",
    icon: Palette,
    tag: "01",
  },
  {
    title: "Social Media Content",
    description:
      "Quick reels, edits, and posts designed to build reach, boost engagement, and grow your fanbase.",
    icon: Smartphone,
    tag: "02",
  },
  {
    title: "Website & Tech",
    description:
      "Clean, functional websites with team info, schedules, galleries, and sponsor sections.",
    icon: MonitorSmartphone,
    tag: "03",
  },
  {
    title: "Marketing Strategy",
    description:
      "Content planning, sponsor decks, and growth strategies tailored exclusively for you.",
    icon: LineChart,
    tag: "04",
  },
  {
    title: "Fan Engagement",
    description:
      "Challenges, shoutouts, WhatsApp groups — tools to keep fans involved on and off the field.",
    icon: Users,
    tag: "05",
  },
  {
    title: "Videos & Photoshoots",
    description:
      "Crisp edits, motion graphics, and player shoots that make your team look next-level.",
    icon: Clapperboard,
    tag: "06",
  },
];

export type WorkCategory = "Events" | "Players" | "Fans" | "Partnerships";

/**
 * Tile shape in the Our Work reels grid (4 columns on desktop, 2 on mobile):
 *   "feature"  – big 2×2 tile, autoplays        (≈ 1:1, two columns wide)
 *   "reel"     – tall vertical reel             (≈ 9:16)
 *   "portrait" – vertical post                  (≈ 2:3)
 *   "square"   – square post                    (1:1)
 *   "wide"     – landscape video, two columns   (≈ 16:9)
 */
export type WorkSize = "feature" | "reel" | "portrait" | "square" | "wide";

export type WorkItem = {
  title: string;
  size: WorkSize;
  caption: string;
  client: string;
  tag: string;
  category: WorkCategory;
  image: string;
  video: string;
};

/**
 * Optional saved arrangement for the Our Work grid (order + size).
 * Leave empty to use the order/sizes in WORK below.
 * To fill it: run the site, open Our Work → "Arrange", drag cards around,
 * click "Copy layout" and paste the result here, replacing this line.
 */
export const WORK_LAYOUT: { title: string; size: WorkSize }[] = [];

export const WORK_CATEGORIES: ("All" | WorkCategory)[] = ["All", "Events", "Players", "Fans", "Partnerships"];

// HOW TO ARRANGE THE GRID
//  • Order  = the order of this array (move an item up/down to change its position).
//  • Shape  = its `size` (see WorkSize above). Empty gaps are filled automatically.
//  The default below packs a full 4-column grid:
//    [ feature feature reel  square ]
//    [ feature feature reel  square ]
//    [ reel    feature feature reel ]
//    [ reel    feature feature reel ]
// Media are free Mixkit stock placeholders — swap the files in /public/media for real project assets.
export const WORK: WorkItem[] = [
  {
    title: "ISPL T10 Wrap-Up",
    size: "feature",
    caption: "@ispl_t10 wrapped up by @12thknight.bleeds.blue — witnessed Sachin & co live",
    client: "ISPL T10",
    tag: "Event Coverage",
    category: "Events",
    image: "/media/img/stadium-yellow.jpg",
    video: "/media/video/stadium-yellow.mp4",
  },
  {
    title: "Final Win Feature",
    size: "reel",
    caption: "With the star of Kolkata Knight Riders' very first final win @manvinder.bisla 💜💛🔥",
    client: "KKR",
    tag: "Player Feature",
    category: "Players",
    image: "/media/img/penalty-shot.jpg",
    video: "/media/video/penalty-shot.mp4",
  },
  {
    title: "Live at LLC Ten10",
    size: "square",
    caption: "Kingshuk was in full flow and live in action making his mark at the #LLCTen10 league",
    client: "LLC Ten10",
    tag: "Live Action",
    category: "Players",
    image: "/media/img/goal.jpg",
    video: "/media/video/goal.mp4",
  },
  {
    title: "Runs to Roots",
    size: "square",
    caption: "Led by Juhi Chawla & KKR, Rizwan and Abhijeet with the Runs to Roots initiative",
    client: "Runs to Roots",
    tag: "Community",
    category: "Partnerships",
    image: "/media/img/team-hands.jpg",
    video: "/media/video/team-hands.mp4",
  },
  {
    title: "Knights Fan Assembly",
    size: "reel",
    caption: "The Knights' fan assembly before the Caribbean Premier League final",
    client: "CPL",
    tag: "Fan Engagement",
    category: "Fans",
    image: "/media/img/fans-phones.jpg",
    video: "/media/video/fans-phones.mp4",
  },
  {
    title: "Hitter Bat Giveaway",
    size: "feature",
    caption: "Special giveaway: a one-of-a-kind tennis cricket bat from @hitterbat 🎁",
    client: "Hitter Bat",
    tag: "Giveaway",
    category: "Fans",
    image: "/media/img/fans-watching.jpg",
    video: "/media/video/fans-watching.mp4",
  },
  {
    title: "Six5Six × KKR",
    size: "reel",
    caption: "In partnership with @six5sixsport, repping the KKR jersey with pride 💜💛",
    client: "Six5Six",
    tag: "Partnership",
    category: "Partnerships",
    image: "/media/img/team-cheer.jpg",
    video: "/media/video/team-cheer.mp4",
  },
];

export type Benefit = { title: string; description: string; icon: LucideIcon };

export const BENEFITS: Benefit[] = [
  {
    title: "Stand Out Everywhere",
    description:
      "Professional graphics, player profiles, and branding to make your team look top-tier in any league.",
    icon: Sparkles,
  },
  {
    title: "Grow Your Fanbase",
    description:
      "Engaging social posts, highlights, stories, and updates to attract and retain loyal fans.",
    icon: TrendingUp,
  },
  {
    title: "Win Sponsorships",
    description:
      "Sponsor decks, branded content, and networking to connect you with businesses and partners.",
    icon: Handshake,
  },
  {
    title: "Consistent Growth",
    description:
      "Content calendar, performance tracking, and media strategy to boost visibility every week.",
    icon: CalendarCheck,
  },
  {
    title: "Look Professional",
    description: "A polished online presence that impresses sponsors, selectors, and leagues.",
    icon: BadgeCheck,
  },
  {
    title: "Build Player Brands",
    description:
      "Highlight reels, stat cards, and spotlight posts to turn every player into a recognizable brand.",
    icon: Star,
  },
];
