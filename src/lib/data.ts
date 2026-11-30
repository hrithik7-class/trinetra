import type { LucideIcon } from "lucide-react";
import {
  Palette,
  Smartphone,
  MonitorSmartphone,
  LineChart,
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
export const SCHEDULE_URL = "/#contact";

export const SOCIALS = {
  instagram: "https://www.instagram.com/sportsdistrict58/",
  linkedin: "https://www.linkedin.com/company/sports-district-58/",
};

export const NAV_LINKS = [
  { label: "Our Services", href: "/#services" },
  { label: "Our Work", href: "/#work" },
  { label: "About Us", href: "/#about" },
  { label: "Contact Us", href: "/#contact" },
];

// Clients shown in the "Our Playing Field" team sheet. `note` = what we did together (from the work captions).
// `note` = a few words on what we did; `logo` (optional) shows in the cell and animates on hover / tap; drop a transparent PNG in public/media/logos and add it here.
export type Client = { name: string; type: string; note: string; logo?: { src: string; w: number; h: number } };
export const CLIENTS: Client[] = [
  { name: "ISPL T10", type: "League", note: "Event coverage", logo: { src: "/media/logos/ispl.png", w: 259, h: 355 } },
  { name: "Kolkata Knight Riders", type: "Franchise", note: "Player & partner content", logo: { src: "/media/logos/kkr.png", w: 269, h: 420 } },
  { name: "VCL", type: "League", note: "League coverage", logo: { src: "/media/logos/vcl.png", w: 370, h: 420 } },
  { name: "Maharaja Trophy KSCA T20", type: "League", note: "Tournament coverage", logo: { src: "/media/logos/maharaja.png", w: 209, h: 254 } },
  { name: "Pro Kabaddi League", type: "League", note: "League content", logo: { src: "/media/logos/pkl.png", w: 420, h: 150 } },
  { name: "Cartoon Network", type: "Brand", note: "Brand content", logo: { src: "/media/logos/cartoon-network.png", w: 420, h: 255 } },
  { name: "Andhra Tennis Ball Premier League", type: "League", note: "League coverage", logo: { src: "/media/logos/atbpl.png", w: 302, h: 257 } },
  { name: "Gujarat Cricket League 2.0", type: "League", note: "League coverage", logo: { src: "/media/logos/gcl.png", w: 420, h: 317 } },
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
    title: "Celebrity & Influencers",
    description:
      "Celebrity management and influencer partnerships that put the right faces behind your brand.",
    icon: Star,
    tag: "03",
  },
  {
    title: "Sponsorships",
    description:
      "Sponsor decks, partnerships and activations that connect your property with the right brands.",
    icon: Handshake,
    tag: "04",
  },
  {
    title: "Marketing Strategy",
    description:
      "Content planning, campaigns and growth strategies tailored exclusively for you.",
    icon: LineChart,
    tag: "05",
  },
  {
    title: "Website & Digital Solutions",
    description:
      "Clean, functional websites and digital platforms with schedules, galleries, and sponsor sections.",
    icon: MonitorSmartphone,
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

/**
 * "The people behind Trinetra" — shown on /about.
 * TODO: replace the placeholders with the real team (name, role, short bio, photo in /public/media/team).
 */
export type TeamMember = { name: string; role: string; bio: string; photo?: string };
export const TEAM: TeamMember[] = [
  { name: "Name", role: "Role", bio: "A line about what they do at Trinetra." },
  { name: "Name", role: "Role", bio: "A line about what they do at Trinetra." },
  { name: "Name", role: "Role", bio: "A line about what they do at Trinetra." },
  { name: "Name", role: "Role", bio: "A line about what they do at Trinetra." },
];
