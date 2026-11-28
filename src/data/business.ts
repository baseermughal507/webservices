export const AGENCY = {
  brandName: "NexaVanta Digital",
  shortName: "NexaVanta",
  tagline: "Your vision. Our digital expertise.",
  workingHours: "Replies typically within 24 hours",
  typicalReplyTime: "< 24h",
  contact: {
    email: "mughalbaseer81@gmail.com",
    phoneDisplay: "+92 311 5892707",
    phoneHref: "tel:+923115892707",
    whatsappNumber: "923115892707",
    whatsappDisplay: "+92 311 5892707",
    whatsappUrl: "https://wa.me/923115892707",
    consultationDuration: "30-minute",
    formspreeEndpoint: "https://formspree.io/f/myzprrnq",
  },
  socials: {
    linkedin: "https://www.linkedin.com/in/baseermughal007/",
  },
  policies: {
    paymentStructure:
      "Clear milestone-based billing agreed in writing before work begins—never hidden fees.",
    ownership:
      "100% ownership of your custom website code, design deliverables, domain, and accounts transfers to you upon project completion and final payment.",
    nda: "Confidentiality agreement (NDA) available before you share sensitive project details.",
    bundleOffer:
      "Every package can be customized—and bundling multiple services saves compared to booking services separately.",
  },
} as const;

export interface AgencyPackage {
  id: "basic" | "standard" | "premium";
  name: "Basic" | "Standard" | "Premium";
  badge: string;
  tagline: string;
  bestFor: string;
  featured?: boolean;
  priceLabel: string;
  priceSubtext: string;
  delivery: string;
  sections: {
    heading: string;
    items: string[];
  }[];
  comparison: {
    website: string;
    websiteSeo: string;
    youtubeEditing: string;
    shortForm: string;
    socialManagement: string;
    platformSeo: string;
    reporting: string;
    support: string;
  };
}

export const AGENCY_PACKAGES: AgencyPackage[] = [
  {
    id: "basic",
    name: "Basic",
    badge: "Essential Launch",
    tagline: "Core website presence, foundational SEO, and starter short-form video & social support.",
    bestFor: "Small businesses, solo founders & creators launching online",
    priceLabel: "$375",
    priceSubtext: "Starting package price",
    delivery: "1 to 2 weeks (Website setup)",
    sections: [
      {
        heading: "Website & Website SEO",
        items: [
          "Responsive landing page or starter website (up to 3–5 pages, custom React or WordPress)",
          "Mobile-friendly UI, contact form & WhatsApp quick connect",
          "Foundational Website SEO (meta titles, descriptions, headings, sitemap & clean URLs)",
        ],
      },
      {
        heading: "Video Editing & Short-Form",
        items: [
          "Short-form vertical video editing (up to 4–6 clips/month for Shorts, TikTok, or Instagram Reels)",
          "Clean cuts, pacing, color balance & proofread safe-zone captions",
          "Basic thumbnail or cover frame styling",
        ],
      },
      {
        heading: "Social Media (Instagram & Facebook)",
        items: [
          "Profile setup & optimization for Instagram and Facebook",
          "Consistent scheduled posting calendar (2–3 posts per week)",
          "Branded graphics & clear caption copywriting",
        ],
      },
    ],
    comparison: {
      website: "Starter website (3–5 pages) or landing page",
      websiteSeo: "Foundational on-page & technical setup",
      youtubeEditing: "Optional add-on / YouTube Shorts ready",
      shortForm: "4–6 vertical edits/mo (Shorts, TikTok, Reels)",
      socialManagement: "Instagram & Facebook (2–3 posts/wk)",
      platformSeo: "Basic profile & caption keyword setup",
      reporting: "Monthly summary check-in",
      support: "2 revision rounds + launch handover",
    },
  },
  {
    id: "standard",
    name: "Standard",
    badge: "Most Popular",
    tagline: "Complete multi-page website, ongoing Website SEO, YouTube editing, and multi-platform growth.",
    bestFor: "Growing businesses & active creators scaling across web and social",
    featured: true,
    priceLabel: "$750",
    priceSubtext: "Most popular growth bundle",
    delivery: "3 to 5 weeks (Website) + Monthly growth",
    sections: [
      {
        heading: "Website & Website SEO",
        items: [
          "Full 5–10 page custom business website or e-commerce store",
          "Easy CMS / product management, speed optimization & analytics setup",
          "Comprehensive Website SEO (keyword research, on-page optimization, internal linking & Search Console)",
        ],
      },
      {
        heading: "YouTube & Short-Form Video Editing",
        items: [
          "Long-form YouTube video editing (up to 4 videos/month) with B-roll, motion callouts & custom thumbnails",
          "Short-form editing (up to 12 clips/month) formatted for YouTube Shorts, TikTok & Instagram Reels",
          "Audio cleanup, color grading, subtitles & long-to-short repurposing",
        ],
      },
      {
        heading: "Social Media (Instagram, Facebook, TikTok & YouTube)",
        items: [
          "Active management across Instagram, Facebook, and TikTok (plus YouTube upload scheduling)",
          "Monthly editorial content calendar, carousels, graphics & captions (4–5 posts/week)",
          "Comment moderation, YouTube/Instagram/TikTok SEO optimization & monthly insights report",
        ],
      },
    ],
    comparison: {
      website: "Full 5–10 page business site or online store",
      websiteSeo: "Full technical, keyword & on-page Website SEO",
      youtubeEditing: "Up to 4 long-form YouTube edits/mo + thumbnails",
      shortForm: "Up to 12 vertical edits/mo (Shorts, TikTok, Reels)",
      socialManagement: "Instagram, Facebook, TikTok & YouTube scheduling",
      platformSeo: "Website + YouTube + Instagram + TikTok SEO",
      reporting: "Detailed monthly performance & SEO report",
      support: "Priority revisions + post-launch web support",
    },
  },
  {
    id: "premium",
    name: "Premium",
    badge: "Full-Scale Partner",
    tagline: "End-to-end digital agency partnership covering custom web platforms, full video production, and 4-platform SEO.",
    bestFor: "Established brands & high-output creators wanting complete execution",
    priceLabel: "$1,500",
    priceSubtext: "Dedicated full-agency scope",
    delivery: "Milestone web roadmap + Dedicated monthly production",
    sections: [
      {
        heading: "Custom Web Platform & Complete Website SEO",
        items: [
          "Custom multi-page website, e-commerce store, booking system, customer portal, or web application",
          "Full website redesigns, third-party business integrations & ongoing monthly maintenance",
          "Ongoing Website SEO, technical audits, speed optimization & SEO blog copywriting",
        ],
      },
      {
        heading: "High-Volume YouTube & Short-Form Production",
        items: [
          "Dedicated YouTube long-form editing (up to 8+ videos/month) with advanced graphics & thumbnail testing",
          "High-volume short-form production (20+ clips/month) tailored natively for Shorts, TikTok, Reels & Facebook",
          "Promotional brand videos, script support, full subtitles & branded visual kits",
        ],
      },
      {
        heading: "Full 4-Platform Social Management & Multi-Platform SEO",
        items: [
          "Complete daily management across YouTube, TikTok, Instagram & Facebook",
          "Full community engagement, Story sequences, carousels, graphics & campaign coordination",
          "Dedicated Platform SEO across Google, YouTube, Instagram & TikTok with strategic monthly reviews",
        ],
      },
    ],
    comparison: {
      website: "Custom web app, portal, e-commerce, or full redesign + care",
      websiteSeo: "Ongoing technical SEO, speed tuning & SEO blog content",
      youtubeEditing: "8+ long-form YouTube edits/mo + full packaging",
      shortForm: "20+ vertical edits/mo (Shorts, TikTok, Reels, FB)",
      socialManagement: "Complete 4-platform management (YT, TT, IG, FB)",
      platformSeo: "Full cross-platform SEO strategy & continuous updates",
      reporting: "Comprehensive monthly strategy & analytics review",
      support: "Dedicated priority support, NDA & ongoing maintenance",
    },
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discovery",
    subtitle: "Understand your business, goals, and requirements",
    description:
      "Every project starts with a conversation—by call, WhatsApp, or email. You tell us what you want to achieve in plain language so we understand your brand, audience, and priorities.",
    deliverables: [
      "Free consultation call or brief review",
      "Audit of your existing website, channels, or content",
      "Clear alignment on goals and required services",
    ],
  },
  {
    number: "02",
    title: "Strategy",
    subtitle: "Create a tailored digital plan, scope, and written quote",
    description:
      "We outline the exact scope, deliverables, timeline, and custom quote—whether you choose Basic, Standard, Premium, or a single specialized service.",
    deliverables: [
      "Written scope of work and service roadmap",
      "Realistic delivery timeline and milestones",
      "Transparent written quote before work begins",
    ],
  },
  {
    number: "03",
    title: "Execution",
    subtitle: "Design, develop, produce content, and optimize",
    description:
      "Once scope and milestones are agreed, we execute across web development, social media calendars, video editing, copywriting, and SEO using modern tools and clean standards.",
    deliverables: [
      "Direct communication with the people doing the work",
      "Structured progress updates and staging previews",
      "Quality checks across devices, formats, and metadata",
    ],
  },
  {
    number: "04",
    title: "Review",
    subtitle: "Share progress early and refine with your feedback",
    description:
      "You review working previews of websites and approve video edits, graphics, captions, and SEO plans before anything goes live—making changes easy and transparent.",
    deliverables: [
      "Interactive website previews before launch",
      "Pre-publishing review for videos, graphics, and captions",
      "Iterative revisions aligned with your brand voice",
    ],
  },
  {
    number: "05",
    title: "Delivery & Growth",
    subtitle: "Smooth launch, full ownership, and ongoing support",
    description:
      "We launch cleanly, hand over full ownership of your deliverables upon final payment, and stay available for ongoing maintenance, monthly content production, social management, and SEO.",
    deliverables: [
      "Full handover of website code, assets, and ownership",
      "Post-launch technical support and guidance",
      "Optional ongoing care, social, video, and SEO retainers",
    ],
  },
];
