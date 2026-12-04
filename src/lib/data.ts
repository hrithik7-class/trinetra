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

// International format, digits only (India +91).
export const WHATSAPP_NUMBER = "917461071845";
export const PHONE_DISPLAY = "+91 74610 71845";
export const PHONE_HREF = `tel:+${WHATSAPP_NUMBER}`;
export const EMAIL = "info@trinetrasports.com";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Trinetra Sports!")}`;
export const SCHEDULE_URL = "/#contact";

export const SOCIALS = {
  instagram: "https://www.instagram.com/trinetra_media_/",
  linkedin: "https://www.linkedin.com/company/trynt-mediain",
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
  { name: "ISPL T10", type: "League", note: "Multi-team media management", logo: { src: "/media/logos/ispl.png", w: 259, h: 355 } },
  { name: "Kolkata Knight Riders", type: "Franchise", note: "Fan engagement content", logo: { src: "/media/logos/kkr.png", w: 269, h: 420 } },
  { name: "VCL", type: "League", note: "Media management for 5 teams", logo: { src: "/media/logos/vcl.png", w: 370, h: 420 } },
  { name: "Maharaja Trophy KSCA T20", type: "League", note: "Tournament media management", logo: { src: "/media/logos/maharaja.png", w: 209, h: 254 } },
  { name: "Pro Kabaddi League", type: "League", note: "Team media management", logo: { src: "/media/logos/pkl.png", w: 420, h: 150 } },
  { name: "Cartoon Network", type: "Brand", note: "Brand content & digital campaigns", logo: { src: "/media/logos/cartoon-network.png", w: 420, h: 255 } },
  { name: "Andhra Tennis Ball Premier League", type: "League", note: "League social media management", logo: { src: "/media/logos/atbpl.png", w: 302, h: 257 } },
  { name: "Gujarat Cricket League 2.0", type: "League", note: "League media management", logo: { src: "/media/logos/gcl.png", w: 420, h: 317 } },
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

export type WorkCategory = "Match Hype" | "Branding" | "Sponsorships" | "Celebs";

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
  /** Optional part of the title that gets the orange marker underline (must appear in `title`). */
  highlight?: string;
  size: WorkSize;
  caption: string;
  client: string;
  tag: string;
  category: WorkCategory;
  image: string;
  video?: string; // optional: photo-only cards are fine
};

/**
 * Optional saved arrangement for the Our Work grid (order + size).
 * Leave empty to use the order/sizes in WORK below.
 * To fill it: run the site, open Our Work → "Arrange", drag cards around,
 * click "Copy layout" and paste the result here, replacing this line.
 */
export const WORK_LAYOUT: { title: string; size: WorkSize }[] = [];

export const WORK_CATEGORIES: ("All" | WorkCategory)[] = ["All", "Match Hype", "Branding", "Sponsorships", "Celebs"];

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
    title: "Match Hype Highlights",
    size: "wide",
    caption: "Match Hype action captured and cut for the fans",
    client: "Trinetra Sports",
    tag: "Match Hype",
    category: "Match Hype",
    image: "/media/img/matchday-1.jpg",
    video: "/media/video/matchday-1.mp4",
  },
  {
    title: "Match Hype Reel",
    size: "reel",
    caption: "The energy of match hype, made to be shared",
    client: "Trinetra Sports",
    tag: "Match Hype",
    category: "Match Hype",
    image: "/media/img/matchday-2.jpg",
    video: "/media/video/matchday-2.mp4",
  },
  {
    title: "Match Hype Moments",
    size: "reel",
    caption: "More match hype, straight from the sidelines",
    client: "Trinetra Sports",
    tag: "Match Hype",
    category: "Match Hype",
    image: "/media/img/matchday-3.jpg",
    video: "/media/video/matchday-3.mp4",
  },
  {
    title: "Match Hype Rewind",
    size: "reel",
    caption: "Relive the biggest match hype moments",
    client: "Trinetra Sports",
    tag: "Match Hype",
    category: "Match Hype",
    image: "/media/img/matchday-4.jpg",
    video: "/media/video/matchday-4.mp4",
  },
  {
    title: "Sixit, Official Ball Partner",
    highlight: "Official Ball Partner",
    size: "portrait",
    caption: "Sixit joins Max T10 as the official ball partner of South India's biggest tennis cricket league",
    client: "Sixit × Max T10",
    tag: "Sponsorship",
    category: "Sponsorships",
    image: "/media/img/sponsor-sixit.jpg",
  },
  {
    title: "GMR ATBPL, Powered by am green",
    highlight: "GMR ATBPL",
    size: "portrait",
    caption: "Andhra Tennisball Premier League 2026, 18-26 Sep, with GMR as title sponsor and am green powering the league",
    client: "ATBPL",
    tag: "Sponsorship",
    category: "Sponsorships",
    image: "/media/img/sponsor-atbpl.jpg",
  },
  {
    title: "Brand in Motion",
    size: "portrait",
    caption: "Team and league branding brought to life on screen",
    client: "Trinetra Sports",
    tag: "Branding",
    category: "Branding",
    image: "/media/img/branding-1.jpg",
    video: "/media/video/branding-1.mp4",
  },
  {
    title: "Branding Reel",
    size: "reel",
    caption: "Identity, graphics and content built for the game",
    client: "Trinetra Sports",
    tag: "Branding",
    category: "Branding",
    image: "/media/img/branding-2.jpg",
    video: "/media/video/branding-2.mp4",
  },
  {
    title: "Closing the deal with Sonu Sood",
    highlight: "Sonu Sood",
    size: "portrait",
    caption: "Sealing the partnership with Sonu Sood",
    client: "Trinetra Sports",
    tag: "Celebs",
    category: "Celebs",
    image: "/media/img/celeb-1.jpg",
  },
  {
    title: "Closing the deal with Md Shami",
    highlight: "Md Shami",
    size: "portrait",
    caption: "Sealing the partnership with Md Shami",
    client: "Trinetra Sports",
    tag: "Celebs",
    category: "Celebs",
    image: "/media/img/celeb-2.jpg",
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
 * Add a `photo` (file in /public/media/team) to any member to replace the initials tile.
 */
export type TeamMember = { name: string; role: string; bio?: string; photo?: string };
export const TEAM: TeamMember[] = [
  {
    name: "Nikhil D",
    role: "Director",
    bio: "Provides leadership and strategic oversight, guiding Trinetra Sports' business direction and long-term growth in sports and entertainment.",
  },
  {
    name: "Roushan Kumar",
    role: "Chief Executive Officer",
    bio: "Leads Trinetra Sports' overall vision, business strategy and operations, building partnerships across sports, media and entertainment.",
    photo: "/media/team/roushan.jpg",
  },
  {
    name: "Md. Rizwan",
    role: "Chief Content Officer",
    bio: "Leads content strategy and creative direction, developing engaging digital content and social media campaigns for sports teams, leagues and brands.",
    photo: "/media/team/rizwan.jpg",
  },
  {
    name: "Kingshuk Chakraborty",
    role: "Chief Production Officer",
    bio: "Oversees content production and execution, coordinating media workflows to deliver high-quality sports photography, videos and digital campaigns.",
    photo: "/media/team/kingshuk.jpg",
  },
  {
    name: "Purushottam Raj",
    role: "Chief Marketing Officer",
    bio: "Drives sports marketing, brand strategy, sponsorship opportunities and integrated marketing campaigns for leagues, brands and sporting properties.",
    photo: "/media/team/purushottam.jpg",
  },
  {
    name: "Ankit",
    role: "Graphic Designer",
    bio: "Creates impactful visual identities, branding materials and social media graphics that help sports teams, leagues and brands stand out.",
    photo: "/media/team/ankit.jpg",
  },
  {
    name: "Himanshu",
    role: "Marketing Intern",
    bio: "Supports digital marketing, campaign execution, market research and business development initiatives across Trinetra Sports' projects.",
  },
];
