import codingImg from "@/assets/coding-service.jpg";
import wordpressImg from "@/assets/wordpress-service.jpg";
import socialImg from "@/assets/social-service.jpg";
import videoImg from "@/assets/video-service.jpg";
import contentImg from "@/assets/content-service.jpg";

export type PortfolioCategory = "Websites" | "Social Media" | "Video Editing" | "SEO" | "Creative Work";

export interface VerifiedProject {
  id: string;
  title: string;
  client: string;
  category: PortfolioCategory;
  secondaryCategories?: PortfolioCategory[];
  typeLabel: string;
  location: string;
  summary: string;
  challenge: string;
  deliverables: string[];
  technologies: string[];
  liveUrl: string;
  image: string;
  verifiedType: "Live Project";
}

export const VERIFIED_PROJECTS: VerifiedProject[] = [];

export interface VideoSample {
  id: string;
  title: string;
  platform: string;
  formatLabel: string;
  aspect: "9:16" | "16:9";
  duration: string;
  videoUrl: string;
  posterUrl: string;
  description: string;
  tags: string[];
}

export const VIDEO_SAMPLES: VideoSample[] = [
  {
    id: "dubai-safari-reel",
    title: "Dubai Desert Safari — Short-Form Edit",
    platform: "Reels · TikTok · Shorts",
    formatLabel: "Short-Form Edit",
    aspect: "9:16",
    duration: "0:29",
    videoUrl: "/videos/dubai-safari.mp4",
    posterUrl: "/videos/dubai-safari-poster.jpg",
    description:
      "Fast-paced 9:16 vertical promotional edit showcasing rhythmic cuts, cinematic color grading, and engaging travel storytelling formatted for Instagram Reels, TikTok, and YouTube Shorts.",
    tags: ["9:16 Vertical", "Travel Promo", "Pacing & Color"],
  },
  {
    id: "egypt-tours-reel",
    title: "Egypt Cultural Tours — Promotional Reel",
    platform: "Reels · TikTok · Shorts",
    formatLabel: "Short-Form Edit",
    aspect: "9:16",
    duration: "0:21",
    videoUrl: "/videos/video2.mp4",
    posterUrl: "/videos/video2-poster.jpg",
    description:
      "Atmospheric 9:16 vertical destination highlight featuring smooth transitions, branded lower-third contact overlays, and visual storytelling tailored for tourism and hospitality social feeds.",
    tags: ["9:16 Vertical", "Brand Overlay", "Tourism Reel"],
  },
  {
    id: "real-estate-tour-reel",
    title: "Luxury Villa — Real Estate Walkthrough",
    platform: "Reels · TikTok · Shorts",
    formatLabel: "Short-Form Edit",
    aspect: "9:16",
    duration: "0:35",
    videoUrl: "/videos/video3.mp4",
    posterUrl: "/videos/video3-poster.jpg",
    description:
      "Dynamic 9:16 vertical property walkthrough edit with fluid speed-ramping, bright natural color balance, and smooth scene transitions built for real estate social marketing.",
    tags: ["9:16 Vertical", "Real Estate", "Speed Ramp"],
  },
  {
    id: "nubian-village-aswan-reel",
    title: "Nubian Village, Aswan — Destination Reel",
    platform: "Reels · TikTok · Shorts",
    formatLabel: "Short-Form Edit",
    aspect: "9:16",
    duration: "0:21",
    videoUrl: "/videos/video4.mp4",
    posterUrl: "/videos/video4-poster.jpg",
    description:
      "Vibrant 9:16 vertical travel spotlight featuring clean location title typography, vivid color grading, and brisk visual pacing designed for travel Reels, TikTok, and Shorts.",
    tags: ["9:16 Vertical", "Title Typography", "Travel Reel"],
  },
];

export interface DemonstrationWork {
  id: string;
  title: string;
  category: PortfolioCategory;
  platform: string;
  summary: string;
  whatItDemonstrates: string[];
  formatSpecs: string[];
  image: string;
  visualKind: "social-calendar" | "video-timeline" | "seo-audit" | "creative-kit";
}

export const DEMONSTRATION_SHOWCASE: DemonstrationWork[] = [
  {
    id: "demo-web-architecture",
    title: "Modern Multi-Page Business Website & E-Commerce Architecture",
    category: "Websites",
    platform: "React · Vite · WordPress · E-Commerce",
    summary:
      "Demonstration of our responsive web engineering standards: clean editorial UI, fast mobile performance, structured navigation, inquiry forms, and foundational Website SEO.",
    whatItDemonstrates: [
      "Responsive desktop, tablet, and smartphone page architecture",
      "Fast-loading React/Vite or manageable WordPress CMS setup",
      "Built-in inquiry funnels, WhatsApp integration, and SEO metadata",
    ],
    formatSpecs: ["Responsive UI", "Fast Load Speed", "SEO-Ready"],
    image: codingImg,
    visualKind: "creative-kit",
  },
  {
    id: "demo-wordpress-cms",
    title: "CMS & Online Store Conversion Framework",
    category: "Websites",
    platform: "WordPress · WooCommerce · Custom Stores",
    summary:
      "Demonstration of an easy-to-manage business website and online store setup designed for clear product browsing, smooth checkout, and independent content updates.",
    whatItDemonstrates: [
      "Self-manageable pages, blogs, and product catalog structure",
      "Mobile-first cart, checkout, and inquiry workflows",
      "Clean URL structure and on-page search engine hygiene",
    ],
    formatSpecs: ["CMS Ready", "E-Commerce", "Mobile-First"],
    image: wordpressImg,
    visualKind: "creative-kit",
  },
  {
    id: "demo-social-system",
    title: "Multi-Platform Content Calendar & Publishing System",
    category: "Social Media",
    platform: "YouTube · TikTok · Instagram · Facebook",
    summary:
      "Demonstration of how NexaVanta Digital structures a 30-day editorial publishing calendar, content pillars, approval workflows, and platform-specific captions across four channels.",
    whatItDemonstrates: [
      "Weekly rhythm balancing educational, authority, and community posts",
      "Platform-specific adaptation (16:9 YouTube, 9:16 Reels/TikTok, Facebook updates)",
      "Pre-publishing client review and scheduling workflow",
    ],
    formatSpecs: ["Editorial Calendar", "Approval Workflow", "Cross-Channel"],
    image: socialImg,
    visualKind: "social-calendar",
  },
  {
    id: "demo-short-form-edit",
    title: "Vertical Short-Form Editing & Safe-Zone Packaging Framework",
    category: "Video Editing",
    platform: "TikTok · Instagram Reels · YouTube Shorts",
    summary:
      "Demonstration of our 9:16 vertical editing workflow: tight opening hook pacing, proofread safe-zone captions, B-roll layering, and clean audio leveling for mobile viewing.",
    whatItDemonstrates: [
      "Safe-zone caption placement clear of platform UI overlays",
      "Structured A-roll, B-roll, motion graphic, and audio timeline",
      "Watermark-free exports formatted for multi-platform publishing",
    ],
    formatSpecs: ["9:16 Vertical", "Safe-Zone Subtitles", "Premiere Pro / CapCut"],
    image: videoImg,
    visualKind: "video-timeline",
  },
  {
    id: "demo-youtube-edit",
    title: "Long-Form YouTube Episode & Thumbnail Packaging Sample",
    category: "Video Editing",
    platform: "YouTube (16:9)",
    summary:
      "Demonstration of our long-form YouTube editing structure: narrative hook opening, chapter dividers, motion callouts, audio cleanup, and mobile-legible thumbnail framing.",
    whatItDemonstrates: [
      "Clean chapter transitions and on-screen key takeaway callouts",
      "Consistent dialogue audio cleanup and subtle background music",
      "Title + thumbnail alignment designed for clear mobile readability",
    ],
    formatSpecs: ["16:9 1080p/4K", "Chapter Graphics", "Thumbnail Pairing"],
    image: videoImg,
    visualKind: "video-timeline",
  },
  {
    id: "demo-seo-blueprint",
    title: "Cross-Platform SEO Architecture Blueprint",
    category: "SEO",
    platform: "Google · YouTube · Instagram · TikTok",
    summary:
      "Demonstration of how we separate SEO execution per platform—pairing technical site crawlability for Google with title/thumbnail metadata for YouTube and on-screen/caption keywords for Instagram and TikTok.",
    whatItDemonstrates: [
      "Website technical checklist: semantic structure, sitemap, page speed",
      "YouTube metadata & chapter architecture vs. TikTok/Instagram search phrasing",
      "Plain-language Search Console and platform insights reporting",
    ],
    formatSpecs: ["Technical SEO", "Platform Keyword Maps", "Transparent Reporting"],
    image: contentImg,
    visualKind: "seo-audit",
  },
  {
    id: "demo-creative-graphics",
    title: "Brand Carousel, Thumbnail & Website Copy Kit",
    category: "Creative Work",
    platform: "Instagram · YouTube · Web",
    summary:
      "Demonstration of cohesive editorial brand design—showing how carousel typography, YouTube thumbnails, and website messaging stay visually unified across every customer touchpoint.",
    whatItDemonstrates: [
      "Consistent typographic hierarchy and brand color discipline",
      "Educational carousel slide structure engineered for clarity",
      "Plain-language website headlines and service copywriting",
    ],
    formatSpecs: ["Carousel Templates", "Thumbnail Grid", "Brand Copy"],
    image: contentImg,
    visualKind: "creative-kit",
  },
];
