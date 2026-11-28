export interface FAQItem {
  question: string;
  answer: string;
}

export interface SubServiceConfig {
  slug: string;
  path: string;
  category: "social" | "video" | "web" | "seo";
  categoryLabel: string;
  categoryPath: string;
  title: string;
  eyebrow: string;
  headline: string;
  intro: string;
  visualType:
    | "youtube-mgmt"
    | "tiktok-mgmt"
    | "instagram-mgmt"
    | "facebook-mgmt"
    | "video-youtube"
    | "video-short"
    | "video-social"
    | "web-business"
    | "web-ecommerce"
    | "web-custom"
    | "web-redesign"
    | "seo-website"
    | "seo-youtube"
    | "seo-instagram"
    | "seo-tiktok";
  problemsSolved: string[];
  included: { title: string; detail: string }[];
  benefits: string[];
  workflow: { step: string; title: string; detail: string }[];
  pricingNote?: {
    type: "verified-web" | "custom";
    tierId?: "starter" | "business" | "enterprise";
    summary: string;
  };
  disclaimer?: string;
  faqs: FAQItem[];
  inquiryPreset: string;
}

export const SERVICE_PILLARS = [
  {
    id: "social",
    title: "Social Media Management",
    shortTitle: "Social Media",
    path: "/social-media-management",
    eyebrow: "01 · Channel Operations",
    tagline: "Consistent, brand-aligned channel management across YouTube, TikTok, Instagram, and Facebook.",
    description:
      "We plan, schedule, publish, and actively manage your social media channels so your business maintains a reliable, professional presence without pulling your team away from core operations.",
    highlights: [
      "YouTube, TikTok, Instagram & Facebook management",
      "Structured monthly content calendars & planning",
      "Consistent publishing, scheduling & community engagement",
      "Clear monthly performance reporting",
    ],
    subLinks: [
      { label: "YouTube Management", path: "/social-media-management/youtube" },
      { label: "TikTok Management", path: "/social-media-management/tiktok" },
      { label: "Instagram Management", path: "/social-media-management/instagram" },
      { label: "Facebook Management", path: "/social-media-management/facebook" },
    ],
  },
  {
    id: "video",
    title: "Video Editing & Content Creation",
    shortTitle: "Video Editing",
    path: "/video-editing",
    eyebrow: "02 · Creative Production",
    tagline: "Retention-focused video editing, short-form reels, thumbnails, graphics, and persuasive copywriting.",
    description:
      "From long-form YouTube episodes and high-tempo vertical videos for TikTok and Reels to branded thumbnails, captions, and website copy, we turn raw ideas and footage into polished digital assets.",
    highlights: [
      "YouTube long-form & YouTube Shorts editing",
      "TikTok, Instagram Reels & Facebook video production",
      "Thumbnails, captions/subtitles & branded graphics",
      "Website copywriting, scripts & blog content",
    ],
    subLinks: [
      { label: "YouTube Video Editing", path: "/video-editing/youtube" },
      { label: "Short-Form Video Editing", path: "/video-editing/short-form" },
      { label: "Social Media Content & Copy", path: "/video-editing/social-media" },
    ],
  },
  {
    id: "web",
    title: "Web Development & Digital Solutions",
    shortTitle: "Web Development",
    path: "/web-development",
    eyebrow: "03 · Engineering & Platforms",
    tagline: "Fast, scalable websites, e-commerce stores, custom web applications, and ongoing care.",
    description:
      "Backed by experienced software engineers, we build conversion-ready business websites, online stores, booking platforms, portals, and dashboards—with fixed written quotes and 100% client ownership.",
    highlights: [
      "Custom business websites & WordPress CMS sites",
      "E-commerce stores with secure payment gateways",
      "Booking systems, portals, dashboards & custom software",
      "Website redesigns, speed tuning & monthly care plans",
    ],
    subLinks: [
      { label: "Business Websites", path: "/web-development/business-websites" },
      { label: "E-Commerce Websites", path: "/web-development/ecommerce" },
      { label: "Custom Software & Web Apps", path: "/web-development/custom-software" },
      { label: "Website Redesign & Upgrades", path: "/web-development/website-redesign" },
    ],
  },
  {
    id: "seo",
    title: "SEO & Digital Marketing",
    shortTitle: "SEO",
    path: "/seo-digital-marketing",
    eyebrow: "04 · Search & Discoverability",
    tagline: "Platform-specific search optimization tailored separately for Google, YouTube, Instagram, and TikTok.",
    description:
      "Search behavior looks different on every platform. We build dedicated optimization strategies for websites, YouTube channels, Instagram profiles, and TikTok accounts to improve long-term discoverability.",
    highlights: [
      "Technical & on-page Website SEO for Google",
      "YouTube search, metadata & thumbnail optimization",
      "Instagram profile, caption & Reels searchability",
      "TikTok keyword, on-screen text & search content planning",
    ],
    subLinks: [
      { label: "Website SEO", path: "/seo/website-seo" },
      { label: "YouTube SEO", path: "/seo/youtube-seo" },
      { label: "Instagram SEO", path: "/seo/instagram-seo" },
      { label: "TikTok SEO", path: "/seo/tiktok-seo" },
    ],
  },
] as const;

export const SOCIAL_SUB_SERVICES: Record<string, SubServiceConfig> = {
  youtube: {
    slug: "youtube",
    path: "/social-media-management/youtube",
    category: "social",
    categoryLabel: "Social Media Management",
    categoryPath: "/social-media-management",
    title: "YouTube Channel Management",
    eyebrow: "Social Media Management · YouTube",
    headline: "Structured YouTube Channel Management for Businesses & Creators",
    intro:
      "Running a consistent YouTube channel requires planning, publishing discipline, packaging, and community care. NexaVanta Digital handles day-to-day YouTube channel operations so you stay focused on recording and growing your business.",
    visualType: "youtube-mgmt",
    problemsSolved: [
      "Inconsistent upload schedules that stall channel momentum",
      "Hours lost formatting descriptions, chapters, end screens, and playlists",
      "Disconnected long-form videos and YouTube Shorts with no unified calendar",
      "Unanswered viewer comments and under-utilized Community tab posts",
    ],
    included: [
      {
        title: "Channel Audit & Structure",
        detail: "Organizing channel layout, featured sections, playlists, branding banners, and About information for clarity.",
      },
      {
        title: "Content Calendar & Episode Planning",
        detail: "Planning long-form releases and supporting YouTube Shorts around audience questions and business priorities.",
      },
      {
        title: "Publishing & Upload Management",
        detail: "Scheduling uploads with structured titles, chapters, descriptions, cards, end screens, and custom thumbnail placement.",
      },
      {
        title: "Community Management",
        detail: "Monitoring and responding to comments according to your brand voice and moderating spam.",
      },
      {
        title: "Cross-Format Coordination",
        detail: "Aligning YouTube Shorts, Community posts, and website embeds to extend the reach of each video.",
      },
      {
        title: "Monthly Performance Reporting",
        detail: "Plain-language reviews of impressions, click-through behavior, watch-time trends, and next-month adjustments.",
      },
    ],
    benefits: [
      "Consistent publishing rhythm without burning internal hours",
      "Clean, organized channel presentation that builds viewer trust",
      "Seamless pairing with our YouTube Video Editing and YouTube SEO services",
      "Transparent monthly reporting with actionable next steps",
    ],
    workflow: [
      { step: "01", title: "Channel Review", detail: "Review existing videos, audience focus, branding, and upload goals." },
      { step: "02", title: "Monthly Plan", detail: "Approve a clear publishing calendar covering long-form uploads and Shorts." },
      { step: "03", title: "Upload & Optimize", detail: "Prepare metadata, thumbnails, chapters, and schedule every release." },
      { step: "04", title: "Engage & Report", detail: "Manage comments, review retention insights, and refine upcoming topics." },
    ],
    pricingNote: {
      type: "custom",
      summary: "Quoted based on monthly upload volume (long-form & Shorts), editing needs, and community management scope.",
    },
    disclaimer:
      "NexaVanta Digital is an independent digital agency and is not officially affiliated with or endorsed by YouTube or Google. Channel growth depends on content quality, niche competition, audience fit, and publishing consistency.",
    faqs: [
      {
        question: "Do you record the videos, or do we provide raw footage?",
        answer:
          "You or your team record the source footage (or provide product/brand assets). We can assist with topic outlines and scripts, and if you add our YouTube Video Editing service, we handle full post-production too.",
      },
      {
        question: "Do we keep full ownership of our YouTube channel?",
        answer:
          "Yes, 100%. You grant manager or editor permissions via YouTube Studio so your primary Google account always retains full ownership.",
      },
      {
        question: "Can we combine YouTube Management with YouTube SEO and Video Editing?",
        answer:
          "Yes. Many clients bundle channel management, video editing, thumbnail design, and YouTube SEO into one coordinated workflow.",
      },
    ],
    inquiryPreset: "YouTube Channel Management",
  },
  tiktok: {
    slug: "tiktok",
    path: "/social-media-management/tiktok",
    category: "social",
    categoryLabel: "Social Media Management",
    categoryPath: "/social-media-management",
    title: "TikTok Account Management",
    eyebrow: "Social Media Management · TikTok",
    headline: "Consistent TikTok Account Management Built for Short-Form Discovery",
    intro:
      "TikTok rewards clarity, consistency, and native short-form pacing. We manage your TikTok content calendar, publishing schedule, captions, and audience engagement so your brand stays active and relevant.",
    visualType: "tiktok-mgmt",
    problemsSolved: [
      "Posting sporadically and losing momentum between campaigns",
      "Struggling to translate brand expertise into native short-form video ideas",
      "Missing caption keywords, hooks, and consistent profile positioning",
      "No structured process to reply to comments and turn viewer questions into follow-up videos",
    ],
    included: [
      {
        title: "Profile Positioning & Bio Setup",
        detail: "Refining profile bio, pinned videos, playlists, and website/link-in-bio direction for clear first impressions.",
      },
      {
        title: "Short-Form Content Planning",
        detail: "Building structured monthly calendars mixing educational, behind-the-scenes, product, and FAQ video concepts.",
      },
      {
        title: "Publishing & Scheduling",
        detail: "Preparing captions, keyword-aligned copy, relevant hashtags, cover frames, and scheduled posting windows.",
      },
      {
        title: "Comment & Audience Engagement",
        detail: "Monitoring comments, answering common questions in your brand voice, and flagging comment topics for future videos.",
      },
      {
        title: "Trend & Format Alignment",
        detail: "Adapting relevant storytelling formats to fit your brand professionally without off-brand gimmicks.",
      },
      {
        title: "Performance Tracking",
        detail: "Monthly breakdown of completion patterns, saves, shares, and content themes resonating with viewers.",
      },
    ],
    benefits: [
      "Reliable posting cadence tailored to your production capacity",
      "Short-form concepts grounded in real customer questions and brand value",
      "Direct integration with our Short-Form Video Editing and TikTok SEO services",
      "Clear monthly reporting without vanity hype",
    ],
    workflow: [
      { step: "01", title: "Account Audit", detail: "Review your profile, audience niche, and existing content library." },
      { step: "02", title: "Content Pillars", detail: "Define repeatable short-form themes and monthly filming prompts." },
      { step: "03", title: "Schedule & Publish", detail: "Approve edits, captions, and cover frames before scheduled release." },
      { step: "04", title: "Review & Iterate", detail: "Track watch behavior and double down on formats your audience engages with." },
    ],
    pricingNote: {
      type: "custom",
      summary: "Custom monthly quote depending on weekly posting frequency, editing volume, and whether TikTok SEO is bundled.",
    },
    disclaimer:
      "NexaVanta Digital is an independent agency and is not affiliated with or endorsed by TikTok. We do not promise viral reach or guaranteed follower counts; results depend on content quality, consistency, niche demand, and platform algorithms.",
    faqs: [
      {
        question: "How often should our business post on TikTok?",
        answer:
          "Consistency matters more than unsustainable volume. Depending on your bandwidth, we typically recommend a sustainable schedule of 3 to 5 posts per week and align your quote accordingly.",
      },
      {
        question: "Can we approve videos and captions before they go live?",
        answer:
          "Yes. We share scheduled batches for your review and approval before publishing so everything matches your brand standards.",
      },
      {
        question: "Can the same short-form content be adapted for Reels and Shorts?",
        answer:
          "Yes. We can plan vertical videos that are tailored and formatted appropriately for TikTok, Instagram Reels, and YouTube Shorts.",
      },
    ],
    inquiryPreset: "TikTok Account Management",
  },
  instagram: {
    slug: "instagram",
    path: "/social-media-management/instagram",
    category: "social",
    categoryLabel: "Social Media Management",
    categoryPath: "/social-media-management",
    title: "Instagram Account Management",
    eyebrow: "Social Media Management · Instagram",
    headline: "Cohesive Instagram Management Across Reels, Carousels & Stories",
    intro:
      "Your Instagram profile often acts as a visual storefront and credibility check. NexaVanta Digital plans, designs, schedules, and manages your Instagram presence so your grid, Reels, and captions work together seamlessly.",
    visualType: "instagram-mgmt",
    problemsSolved: [
      "A disjointed feed with inconsistent typography, colors, and messaging",
      "Empty stretches between posts due to lack of time or content planning",
      "Under-utilized Instagram Reels, carousels, and Story highlights",
      "Missed comments and DMs from prospective customers",
    ],
    included: [
      {
        title: "Profile & Highlight Architecture",
        detail: "Organizing bio copy, searchable name fields, Story Highlights, pinned posts, and link routing.",
      },
      {
        title: "Editorial Content Calendar",
        detail: "Balanced monthly planning across Reels, educational carousels, static brand posts, and Story prompts.",
      },
      {
        title: "Visual Consistency & Grid Planning",
        detail: "Maintaining cohesive typography, color hierarchy, and cover frames aligned with your brand identity.",
      },
      {
        title: "Caption Writing & Scheduling",
        detail: "Clear, value-driven captions paired with keyword-conscious descriptions and structured publishing schedules.",
      },
      {
        title: "Community & Engagement Care",
        detail: "Responding to comments and inquiries using agreed brand guidelines and escalation protocols.",
      },
      {
        title: "Monthly Insights Summary",
        detail: "Tracking saves, shares, reach patterns, profile actions, and content format performance.",
      },
    ],
    benefits: [
      "A polished, trustworthy brand presence visitors immediately recognize",
      "Balanced mix of Reels for discovery and carousels/posts for authority",
      "Seamless coordination with Instagram SEO and Short-Form Video Editing",
      "Full approval visibility before posts go live",
    ],
    workflow: [
      { step: "01", title: "Brand & Grid Audit", detail: "Assess your visual identity, bio clarity, and current audience engagement." },
      { step: "02", title: "Monthly Calendar", detail: "Map out Reels, carousels, graphics, and Story themes for approval." },
      { step: "03", title: "Production & Scheduling", detail: "Prepare visuals, captions, alt text, and schedule posts consistently." },
      { step: "04", title: "Engage & Refine", detail: "Support community interaction and review monthly insights to guide the next cycle." },
    ],
    pricingNote: {
      type: "custom",
      summary: "Quoted based on monthly post/carousel count, Reels editing requirements, Story coverage, and engagement scope.",
    },
    disclaimer:
      "NexaVanta Digital is an independent agency and has no official partnership with Instagram or Meta. Organic reach and follower growth depend on audience demand, visual quality, consistency, and market competition.",
    faqs: [
      {
        question: "Do you create the graphics and carousels as well as manage posting?",
        answer:
          "Yes. We design branded carousels, static graphics, and Reels covers, or work with your existing photography and video clips.",
      },
      {
        question: "How do we share access safely?",
        answer:
          "We use Meta Business Suite partner/role access whenever possible so your business maintains full administrative control.",
      },
      {
        question: "Do you handle Instagram Stories too?",
        answer:
          "Yes, Story sequences and highlight covers can be included in your monthly management scope.",
      },
    ],
    inquiryPreset: "Instagram Account Management",
  },
  facebook: {
    slug: "facebook",
    path: "/social-media-management/facebook",
    category: "social",
    categoryLabel: "Social Media Management",
    categoryPath: "/social-media-management",
    title: "Facebook Page Management",
    eyebrow: "Social Media Management · Facebook",
    headline: "Reliable Facebook Page Management for Brand Trust & Community Reach",
    intro:
      "For local businesses, service brands, and global academies, an active Facebook Page remains a vital trust signal and customer inquiry channel. We keep your Page organized, active, and responsive.",
    visualType: "facebook-mgmt",
    problemsSolved: [
      "Outdated Page information, inactive feeds, or neglected customer inquiries",
      "Inconsistent posting across graphics, updates, and native video clips",
      "Slow response times to comments and Messenger questions",
      "Lack of alignment between Facebook content and website offers",
    ],
    included: [
      {
        title: "Page Setup & Information Audit",
        detail: "Ensuring business details, services, CTA buttons, cover visuals, and contact links are accurate and clear.",
      },
      {
        title: "Content Calendar & Post Creation",
        detail: "Planning regular branded posts, service spotlights, educational graphics, and native Facebook videos/Reels.",
      },
      {
        title: "Consistent Scheduling",
        detail: "Publishing via Meta Business Suite on an agreed cadence aligned with your target audience's time zones.",
      },
      {
        title: "Comment & Community Moderation",
        detail: "Handling routine comments, routing sales inquiries to your team, and removing spam.",
      },
      {
        title: "Cross-Channel Alignment",
        detail: "Coordinating Facebook announcements with Instagram posts, website landing pages, and seasonal offers.",
      },
      {
        title: "Monthly Performance Reporting",
        detail: "Clear summary of Page reach, post engagement, link clicks, and audience response trends.",
      },
    ],
    benefits: [
      "An active, credible business Page whenever prospects look you up",
      "Coordinated messaging across Facebook, Instagram, and your website",
      "Structured moderation and inquiry routing",
      "Clear monthly summaries without bloated agency jargon",
    ],
    workflow: [
      { step: "01", title: "Page Audit", detail: "Verify Page structure, branding, links, and Meta Business Suite setup." },
      { step: "02", title: "Content Plan", detail: "Approve monthly topics covering services, proof points, and video updates." },
      { step: "03", title: "Publish & Moderate", detail: "Schedule posts, format native videos, and monitor community comments." },
      { step: "04", title: "Report & Improve", detail: "Share monthly performance notes and refine upcoming content." },
    ],
    pricingNote: {
      type: "custom",
      summary: "Custom monthly quote based on posting frequency, visual/video deliverables, and whether bundled with Instagram management.",
    },
    disclaimer:
      "NexaVanta Digital is an independent digital agency and is not affiliated with or endorsed by Facebook or Meta. Results depend on content quality, audience relevance, consistency, and competition.",
    faqs: [
      {
        question: "Can you manage both our Facebook Page and Instagram account together?",
        answer:
          "Yes. Managing Facebook and Instagram together streamlines content planning, visual consistency, and Meta Business Suite scheduling.",
      },
      {
        question: "Do you handle Facebook native video and Reels?",
        answer:
          "Yes. We format and publish native videos and Reels alongside graphic posts and business updates.",
      },
      {
        question: "Will you respond to customer messages?",
        answer:
          "We can handle routine comment responses and FAQ replies based on an approved playbook, while escalating sales or complex support inquiries directly to your team.",
      },
    ],
    inquiryPreset: "Facebook Page Management",
  },
};

export const VIDEO_SUB_SERVICES: Record<string, SubServiceConfig> = {
  youtube: {
    slug: "youtube",
    path: "/video-editing/youtube",
    category: "video",
    categoryLabel: "Video Editing & Content Creation",
    categoryPath: "/video-editing",
    title: "YouTube Video Editing",
    eyebrow: "Video Editing · Long-Form & Shorts",
    headline: "Retention-Minded YouTube Video Editing & Thumbnail Packaging",
    intro:
      "Long-form YouTube videos require strong opening hooks, tight pacing, clean audio, purposeful B-roll, and visual clarity. We edit educational, business, podcast, and creator videos built to hold viewer attention.",
    visualType: "video-youtube",
    problemsSolved: [
      "Hours spent editing raw talking-head or screen-recorded footage each week",
      "Slow intros and unedited pauses that cause viewers to click away early",
      "Inconsistent sound levels, color balance, or graphics across episodes",
      "Thumbnails that fail to communicate the value of the video clearly",
    ],
    included: [
      {
        title: "Narrative Pacing & Structural Cuts",
        detail: "Tightening dead air, shaping clear opening hooks, and pacing sections for smooth viewer retention.",
      },
      {
        title: "Motion Graphics, Lower Thirds & Callouts",
        detail: "Clean on-screen titles, chapter markers, visual callouts, and branded graphics—never cluttered.",
      },
      {
        title: "B-Roll & Visual Storytelling",
        detail: "Layering relevant screen visuals, product shots, and supporting footage to reinforce key points.",
      },
      {
        title: "Audio Cleanup & Color Correction",
        detail: "Balancing dialogue clarity, reducing background noise, adding subtle music beds, and matching color tones.",
      },
      {
        title: "Captions & Subtitles",
        detail: "Clean SRT subtitle files or styled burned-in captions where needed for accessibility.",
      },
      {
        title: "Custom Thumbnail Design",
        detail: "High-contrast, legible thumbnails designed to work clearly on both mobile feeds and desktop screens.",
      },
    ],
    benefits: [
      "Consistent studio-grade polish across every episode",
      "Predictable turnaround schedule so you never miss an upload",
      "Edited using professional workflows (Adobe Premiere Pro, CapCut, and modern post-production tools)",
      "Optional repurposing into YouTube Shorts, Reels, and TikTok clips",
    ],
    workflow: [
      { step: "01", title: "Footage Handoff", detail: "Upload raw clips and notes via Google Drive, Frame.io, or your preferred cloud folder." },
      { step: "02", title: "Assembly & Edit", detail: "Cut for pacing, layer visuals, clean audio, and add motion elements." },
      { step: "03", title: "Review & Revisions", detail: "Timestamped feedback round to refine cuts, graphics, or audio levels." },
      { step: "04", title: "Final Delivery", detail: "Receive export-ready 1080p/4K video files, captions, and custom thumbnail assets." },
    ],
    pricingNote: {
      type: "custom",
      summary: "Quoted per video or monthly retainer based on raw footage length, finished runtime, motion complexity, and thumbnail needs.",
    },
    faqs: [
      {
        question: "What video styles do you edit for YouTube?",
        answer:
          "We edit business/educational videos, tutorials, founder commentary, interviews/podcasts, product walkthroughs, and promotional brand videos.",
      },
      {
        question: "Can you also cut YouTube Shorts from each long-form episode?",
        answer:
          "Yes. Extracting 9:16 vertical highlights from long-form YouTube videos is one of the most efficient ways to feed Shorts, TikTok, and Instagram Reels.",
      },
      {
        question: "How do we send large raw video files?",
        answer:
          "You can share raw footage via Google Drive, Dropbox, OneDrive, or WeTransfer. We organize a clean shared folder structure for every client.",
      },
    ],
    inquiryPreset: "YouTube Video Editing",
  },
  "short-form": {
    slug: "short-form",
    path: "/video-editing/short-form",
    category: "video",
    categoryLabel: "Video Editing & Content Creation",
    categoryPath: "/video-editing",
    title: "Short-Form Video Editing",
    eyebrow: "Video Editing · Reels, TikTok & Shorts",
    headline: "High-Clarity Short-Form Editing for TikTok, Instagram Reels & YouTube Shorts",
    intro:
      "Vertical video is the fastest way to reach new audiences across TikTok, Instagram Reels, YouTube Shorts, and Facebook. We edit crisp, well-paced vertical videos with readable captions, strong visual hooks, and clean branding.",
    visualType: "video-short",
    problemsSolved: [
      "Raw phone clips that look unfinished or lack visual hooks in the first 3 seconds",
      "Auto-generated captions full of typos or hidden behind platform UI buttons",
      "Long podcasts or webinars sitting unused instead of being clipped into vertical assets",
      "Spending hours editing one 45-second clip instead of focusing on clients",
    ],
    included: [
      {
        title: "9:16 Vertical Framing & Safe-Zone Formatting",
        detail: "Composing visuals and text inside platform safe zones so captions never collide with TikTok or Reels overlays.",
      },
      {
        title: "Opening Hook Pacing",
        detail: "Tight jump-cuts, visual emphasis, and pattern interrupts to clarify the topic immediately.",
      },
      {
        title: "Accurate Styled Captions & Subtitles",
        detail: "Human-checked captions timed cleanly to speech for silent-scroll and sound-on viewers alike.",
      },
      {
        title: "Long-to-Short Repurposing",
        detail: "Extracting standalone moments from YouTube videos, podcasts, interviews, or webinars.",
      },
      {
        title: "Branded Visual Elements",
        detail: "Subtle color grading, brand fonts, B-roll overlays, sound design, and clean end-frames.",
      },
      {
        title: "Cross-Platform Export Readiness",
        detail: "Delivering clean, watermark-free exports ready for TikTok, Instagram Reels, YouTube Shorts, and Facebook.",
      },
    ],
    benefits: [
      "Batch delivery so you always have a queue of ready-to-publish vertical videos",
      "Clean typography and brand consistency rather than noisy template clutter",
      "Human-proofed subtitles tailored for mobile legibility",
      "Flexible monthly volumes tailored to your publishing cadence",
    ],
    workflow: [
      { step: "01", title: "Clip Intake", detail: "Share raw vertical recordings or long-form source videos." },
      { step: "02", title: "Hook & Edit", detail: "Shape the opening seconds, tighten pacing, add B-roll and sound polish." },
      { step: "03", title: "Captions & Safe Zones", detail: "Add proofread captions positioned cleanly for TikTok, Reels, and Shorts." },
      { step: "04", title: "Approve & Export", detail: "Review batch edits and download ready-to-post vertical files." },
    ],
    pricingNote: {
      type: "custom",
      summary: "Quoted per batch or monthly package based on number of vertical videos, clip length, and repurposing scope.",
    },
    faqs: [
      {
        question: "Do you edit raw phone videos?",
        answer:
          "Yes. Modern smartphones shoot sharp video—we help guide simple framing and lighting basics, then handle color, audio cleanup, pacing, B-roll, and captions.",
      },
      {
        question: "Are your exports free of watermarks?",
        answer:
          "Always. Every video is exported cleanly so you can publish natively across TikTok, Instagram Reels, YouTube Shorts, and Facebook.",
      },
      {
        question: "Can you match our existing brand fonts and colors?",
        answer:
          "Yes. We build a simple caption and motion style guide from your brand kit so every video looks unmistakably yours.",
      },
    ],
    inquiryPreset: "Short-Form Video Editing",
  },
  "social-media": {
    slug: "social-media",
    path: "/video-editing/social-media",
    category: "video",
    categoryLabel: "Video Editing & Content Creation",
    categoryPath: "/video-editing",
    title: "Social Media Content, Graphics & Copywriting",
    eyebrow: "Content Creation · Graphics, Thumbnails & Copy",
    headline: "Cohesive Social Graphics, Promotional Videos & Written Content",
    intro:
      "Strong digital presence combines visual polish with clear writing. NexaVanta Digital produces social media graphics, carousels, promotional videos, thumbnail designs, website copywriting, and blog articles tailored to your audience.",
    visualType: "video-social",
    problemsSolved: [
      "Generic templates that make your brand blend in with competitors",
      "Website pages and blogs left half-written or unclear about what you offer",
      "Disconnected visual styles across your website, YouTube thumbnails, and social feeds",
      "No dedicated creative team to turn announcements into polished promotional assets",
    ],
    included: [
      {
        title: "Social Media Graphics & Carousels",
        detail: "Structured educational carousels, announcement graphics, quote cards, and Story visuals built to your brand system.",
      },
      {
        title: "Promotional & Product Videos",
        detail: "Concise explainer clips, service spotlights, and launch promos formatted for web and social feeds.",
      },
      {
        title: "Thumbnail Design",
        detail: "Clear, brand-consistent thumbnails for YouTube episodes, Reels covers, and video playlists.",
      },
      {
        title: "Website Copywriting",
        detail: "Plain-language, persuasive copy for homepages, service pages, landing pages, and FAQs.",
      },
      {
        title: "Blog & Article Writing",
        detail: "Structured, informative blog articles written for real readers and aligned with website SEO best practices.",
      },
      {
        title: "Caption & Script Support",
        detail: "Clear social captions and short-form video outlines that keep messaging sharp and consistent.",
      },
    ],
    benefits: [
      "Unified visual and written voice across your website and social channels",
      "Clear, jargon-free writing focused on customer comprehension",
      "Reusable brand templates and organized deliverable folders",
      "Flexible bundling with Web Development, Social Management, or SEO",
    ],
    workflow: [
      { step: "01", title: "Brand Briefing", detail: "Align on visual guidelines, tone of voice, target audience, and goals." },
      { step: "02", title: "Concept & Draft", detail: "Develop initial graphic layouts, video storyboards, or copy drafts." },
      { step: "03", title: "Client Review", detail: "Gather structured feedback and refine visuals or wording." },
      { step: "04", title: "Final Assets", detail: "Deliver print/web-ready files, formatted graphics, and clean copy docs." },
    ],
    pricingNote: {
      type: "custom",
      summary: "Quoted per project or monthly creative retainer depending on asset volume, video scope, and writing deliverables.",
    },
    faqs: [
      {
        question: "Can you write copy for a new website you are building for us?",
        answer:
          "Yes. Pairing Website Copywriting with our Web Development service ensures the layout and messaging are designed together from day one.",
      },
      {
        question: "Do you write SEO-structured blog posts?",
        answer:
          "Yes. We research real customer questions and structure articles with clean headings, readable formatting, and internal linking suggestions.",
      },
      {
        question: "What file formats do we receive for graphics and thumbnails?",
        answer:
          "We deliver platform-ready PNG/JPG/WebP exports (and MP4 for motion/promos) sized properly for each platform.",
      },
    ],
    inquiryPreset: "Social Media Content & Copywriting",
  },
};

export const WEB_SUB_SERVICES: Record<string, SubServiceConfig> = {
  "business-websites": {
    slug: "business-websites",
    path: "/web-development/business-websites",
    category: "web",
    categoryLabel: "Web Development & Digital Solutions",
    categoryPath: "/web-development",
    title: "Business Websites",
    eyebrow: "Web Development · Business Websites",
    headline: "Business Websites Designed to Build Trust and Generate Inquiries",
    intro:
      "A fast, custom-built business website explains what you do clearly, looks sharp on every phone and desktop screen, and makes it effortless for prospective clients to contact you or book a call.",
    visualType: "web-business",
    problemsSolved: [
      "Relying only on social media profiles without a central, credible website",
      "Slow, template-heavy websites that confuse visitors on mobile devices",
      "Difficulty updating basic text, photos, or service info without calling a developer",
      "Missing technical foundations needed for Google search indexing",
    ],
    included: [
      {
        title: "Custom Design Built Around Your Brand",
        detail: "Clean editorial layouts tailored to your audience—whether React/Vite custom code or manageable WordPress CMS.",
      },
      {
        title: "Mobile-First Responsive Engineering",
        detail: "Tested across phones, tablets, laptops, and large monitors with clean navigation and crisp readability.",
      },
      {
        title: "Conversion & Inquiry Channels",
        detail: "Functional contact forms, WhatsApp integration, booking links, and clear calls to action.",
      },
      {
        title: "Google Search Foundations",
        detail: "Semantic HTML, per-page meta titles and descriptions, clean URL structure, sitemap, and fast loading.",
      },
      {
        title: "HTTPS Security & Analytics Setup",
        detail: "Secure deployment, SSL configuration, and visitor statistics setup so you understand site traffic.",
      },
      {
        title: "Full Ownership & Post-Launch Support",
        detail: "Domain, hosting, and code in your name—plus 1 to 3 months of included post-launch support depending on package.",
      },
    ],
    benefits: [
      "Fixed written quote before work begins—no surprise billing",
      "Weekly working demos so you can review progress early",
      "Typical delivery in 1–2 weeks (Starter) or 3–6 weeks (Business)",
      "100% ownership transfers to you upon final payment",
    ],
    workflow: [
      { step: "01", title: "Free 30-Min Call", detail: "Discuss your business, goals, and pages needed in plain language." },
      { step: "02", title: "Written Plan & Fixed Quote", detail: "Receive exact scope, page list, timeline, and fixed price." },
      { step: "03", title: "Design & Weekly Demos", detail: "Review live staging progress every week and share feedback." },
      { step: "04", title: "Launch & Handover", detail: "Deploy live with HTTPS, guide you on updates, and provide post-launch support." },
    ],
    pricingNote: {
      type: "custom",
      tierId: "starter",
      summary: "Quoted clearly in writing based on page count, custom React vs. WordPress CMS requirements, and integrations. Bundle savings available when paired with SEO or social media.",
    },
    faqs: [
      {
        question: "How long does a business website take to build?",
        answer:
          "A landing page or small company website usually takes 1 to 2 weeks. A full 5 to 10 page business website typically takes 3 to 6 weeks. Your written quote specifies the exact schedule.",
      },
      {
        question: "Will I own the website, domain, and code?",
        answer:
          "Yes. Upon final payment, 100% ownership of the code, design, domain, and hosting setup transfers to you, written directly into the agreement.",
      },
      {
        question: "Do you build custom-coded sites or WordPress sites?",
        answer:
          "Both. We choose the stack that best fits your project—such as React/Vite/Tailwind for ultra-fast modern web apps, or WordPress when you want familiar self-managed blogging and CMS workflows.",
      },
    ],
    inquiryPreset: "Business Website Development",
  },
  ecommerce: {
    slug: "ecommerce",
    path: "/web-development/ecommerce",
    category: "web",
    categoryLabel: "Web Development & Digital Solutions",
    categoryPath: "/web-development",
    title: "E-Commerce Websites",
    eyebrow: "Web Development · Online Stores",
    headline: "Online Stores Built for Effortless Browsing, Checkout & Order Management",
    intro:
      "Move beyond manual order-taking in DMs and spreadsheets. We build fast, mobile-first online stores with secure payment gateways, clear product catalogs, and a straightforward admin panel for managing stock and orders.",
    visualType: "web-ecommerce",
    problemsSolved: [
      "Losing sales because customers have to message manually to ask for prices or place orders",
      "Clunky mobile checkout experiences that cause shoppers to abandon carts",
      "Time-consuming inventory tracking and manual order confirmation emails",
      "Payment gateway limitations across local and international markets",
    ],
    included: [
      {
        title: "Product & Category Architecture",
        detail: "Clean product detail pages, variants, filtering, search, and organized collection browsing.",
      },
      {
        title: "Mobile-First Cart & Checkout",
        detail: "Frictionless shopping cart and checkout flow optimized for smartphone buyers.",
      },
      {
        title: "Secure Online Payments",
        detail: "Integration with Stripe, PayPal, or regional payment gateways (UAE, Saudi Arabia, UK, US, Pakistan) plus COD where needed.",
      },
      {
        title: "Admin & Order Management",
        detail: "Simple backend dashboard to add products, adjust prices, track inventory, and manage order fulfillment.",
      },
      {
        title: "Automated Notifications & Shipping Rules",
        detail: "Order confirmation emails for both you and your customers, plus delivery zones and discount codes.",
      },
      {
        title: "Search & Launch Support",
        detail: "Structured product metadata for Google search and 3 months of post-launch support on Business builds.",
      },
    ],
    benefits: [
      "Take orders 24/7 with automated confirmations and inventory tracking",
      "Honest guidance on custom e-commerce vs. WooCommerce/Shopify based on your needs",
      "Fixed written quote and weekly working demos",
      "Full store ownership and handover training included",
    ],
    workflow: [
      { step: "01", title: "Store Discovery", detail: "Review product types, shipping rules, target markets, and payment gateways." },
      { step: "02", title: "Architecture & Quote", detail: "Agree on platform choice, store features, timeline, and fixed quote." },
      { step: "03", title: "Build & Test Checkout", detail: "Develop catalog, cart, admin panel, and run end-to-end payment testing." },
      { step: "04", title: "Launch & Training", detail: "Go live, train your team on managing orders, and provide 3 months of support." },
    ],
    pricingNote: {
      type: "custom",
      tierId: "business",
      summary: "Custom written quote based on product catalog size, payment gateways, custom features, and shipping integrations.",
    },
    faqs: [
      {
        question: "Which payment methods can my online store accept?",
        answer:
          "We integrate Stripe, PayPal, and regional gateways suited to your country (including UAE, Saudi Arabia, UK, US, and Pakistan options such as bank transfer or cash on delivery where relevant).",
      },
      {
        question: "Will I be able to add products and update prices myself?",
        answer:
          "Yes. Every store includes an easy-to-use admin dashboard and a plain-language handover guide so you can manage products and orders independently.",
      },
      {
        question: "How long does an e-commerce store take to launch?",
        answer:
          "Typically 3 to 6 weeks depending on the number of products, custom integrations, and payment approvals.",
      },
    ],
    inquiryPreset: "E-Commerce Website Development",
  },
  "custom-software": {
    slug: "custom-software",
    path: "/web-development/custom-software",
    category: "web",
    categoryLabel: "Web Development & Digital Solutions",
    categoryPath: "/web-development",
    title: "Custom Software & Web Applications",
    eyebrow: "Web Development · Digital Solutions",
    headline: "Custom Web Applications, Portals, Booking Systems & Business Dashboards",
    intro:
      "When off-the-shelf software forces your team into messy spreadsheets and disconnected tools, we engineer bespoke web applications tailored to how your business actually operates.",
    visualType: "web-custom",
    problemsSolved: [
      "Teams juggling disconnected spreadsheets, WhatsApp threads, and manual tracking",
      "Paying monthly seat fees for multiple SaaS tools that still don't talk to each other",
      "Lack of a branded customer portal, booking workflow, or real-time operations dashboard",
      "Slow or inflexible internal tools holding back staff productivity",
    ],
    included: [
      {
        title: "Customer & Staff Portals",
        detail: "Role-based logins, account dashboards, document sharing, and client self-service workflows.",
      },
      {
        title: "Booking, Listing & Management Systems",
        detail: "Custom appointment booking, property/inventory portals, order pipelines, and resource management.",
      },
      {
        title: "Business Dashboards & Reporting",
        detail: "Clean operational interfaces showing live business data stored in secure, structured databases.",
      },
      {
        title: "Business Integrations & APIs",
        detail: "Connecting payments, accounting, CRM, email, and messaging tools so data flows automatically.",
      },
      {
        title: "Modern Engineering Stack",
        detail: "Built with proven technologies including React, Angular, TypeScript, Node.js, and Supabase/PostgreSQL.",
      },
      {
        title: "Hosting, Documentation & 6+ Months Support",
        detail: "Reliable cloud deployment, automated backups, weekly working demos, written documentation, and extended support.",
      },
    ],
    benefits: [
      "Built with clean, scalable architecture tailored directly to your operations",
      "Staged milestone delivery with regular working previews",
      "Honest advice—if a ready-made tool fits better, we tell you upfront",
      "100% IP and source code ownership upon final payment",
    ],
    workflow: [
      { step: "01", title: "Workflow Mapping", detail: "Document your current operational bottlenecks, user roles, and data flows." },
      { step: "02", title: "Staged Specification", detail: "Break the build into clear phases with fixed costs and deliverables per stage." },
      { step: "03", title: "Iterative Engineering", detail: "Build with regular working previews and quality reviews before every milestone." },
      { step: "04", title: "Deployment & Support", detail: "Deploy to production, train staff, hand over full documentation, and support post-launch." },
    ],
    pricingNote: {
      type: "custom",
      tierId: "enterprise",
      summary: "Quoted in transparent milestone stages based on user roles, integrations, database architecture, and delivery timeline.",
    },
    faqs: [
      {
        question: "How do I know whether I need custom software or a ready-made tool?",
        answer:
          "During our free 30-minute call we evaluate both options honestly. If a ready-made tool solves your problem reliably, we recommend it; custom software makes sense when workarounds cost you time every day.",
      },
      {
        question: "How do I track progress on a larger build?",
        answer:
          "You see a live working demo every week, receive written progress updates, and approve milestones in stages rather than waiting months for a reveal.",
      },
      {
        question: "Can you integrate with our existing payment or accounting tools?",
        answer:
          "Yes. We routinely connect web applications with payment gateways, email services, databases, and third-party business APIs.",
      },
    ],
    inquiryPreset: "Custom Software & Web Applications",
  },
  "website-redesign": {
    slug: "website-redesign",
    path: "/web-development/website-redesign",
    category: "web",
    categoryLabel: "Web Development & Digital Solutions",
    categoryPath: "/web-development",
    title: "Website Redesign, Modernization & Care",
    eyebrow: "Web Development · Redesign & Speed",
    headline: "Modernize Slow, Outdated Websites Without Disrupting Your Business",
    intro:
      "If your current website looks dated, loads slowly on mobile, or is painful to update, we audit what exists today, preserve what works, and upgrade or rebuild it step by step—with ongoing maintenance available afterward.",
    visualType: "web-redesign",
    problemsSolved: [
      "Dated visual design that undermines credibility with new prospects",
      "Sluggish page load times hurting user experience and Google visibility",
      "Broken mobile layouts, outdated plugins, or unmaintained legacy codebases",
      "Fear of losing existing content, URLs, or search traffic during a redesign",
    ],
    included: [
      {
        title: "Full Technical & UX Audit",
        detail: "Reviewing current page speed, mobile usability, structure, and technical issues before writing a line of code.",
      },
      {
        title: "Step-by-Step Modernization Plan",
        detail: "Rebuilding or upgrading in controlled stages so your live business stays operational throughout.",
      },
      {
        title: "Content & Data Migration",
        detail: "Safely migrating existing pages, articles, images, and records with proper URL continuity.",
      },
      {
        title: "Speed & Core Web Vitals Optimization",
        detail: "Trimming bloated assets, optimizing images, and streamlining frontend performance.",
      },
      {
        title: "Modern Editorial UI Refresh",
        detail: "Upgrading typography, spacing, navigation clarity, and inquiry flows to modern agency standards.",
      },
      {
        title: "Ongoing Care & Maintenance Option",
        detail: "Optional monthly maintenance plans covering updates, security patches, backups, speed checks, and ongoing content updates.",
      },
    ],
    benefits: [
      "Keep working elements while fixing structural and visual bottlenecks",
      "Measured speed improvements rather than guesswork",
      "Works whether we built your original site or another developer did",
      "Clean transition with zero unannounced downtime",
    ],
    workflow: [
      { step: "01", title: "Audit Existing Site", detail: "Inspect architecture, speed metrics, content inventory, and pain points." },
      { step: "02", title: "Written Upgrade Plan", detail: "Agree on redesign scope, migration safeguards, timeline, and fixed quote." },
      { step: "03", title: "Staging Rebuild", detail: "Build and test the new experience on a private staging URL with regular previews." },
      { step: "04", title: "Smooth Cutover", detail: "Switch live cleanly, verify links and forms, and provide post-launch support." },
    ],
    pricingNote: {
      type: "custom",
      tierId: "business",
      summary: "Redesigns and ongoing maintenance plans are quoted in writing based on current site size, migration complexity, and support needs.",
    },
    faqs: [
      {
        question: "Can you redesign or maintain a website built by someone else?",
        answer:
          "Yes. We start with a technical check of your current site, document what needs improvement, and take it over or rebuild it cleanly.",
      },
      {
        question: "Will my website go offline during the redesign?",
        answer:
          "No. We build and review the redesigned site on a private staging link first, then switch it live smoothly once you approve everything.",
      },
      {
        question: "Do you offer ongoing maintenance after launch?",
        answer:
          "Yes. Beyond post-launch support, we offer flexible ongoing maintenance plans covering updates, backups, speed checks, and regular site improvements.",
      },
    ],
    inquiryPreset: "Website Redesign & Speed Optimization",
  },
};

export const SEO_SUB_SERVICES: Record<string, SubServiceConfig> = {
  "website-seo": {
    slug: "website-seo",
    path: "/seo/website-seo",
    category: "seo",
    categoryLabel: "SEO & Digital Marketing",
    categoryPath: "/seo-digital-marketing",
    title: "Website SEO",
    eyebrow: "SEO · Google & Search Engines",
    headline: "Technical & On-Page Website SEO Built for Sustainable Search Visibility",
    intro:
      "Search engines reward websites that are fast, clearly structured, technically sound, and genuinely helpful to searchers. NexaVanta Digital optimizes your site architecture, technical health, and page content so prospective customers can find you more easily on Google.",
    visualType: "seo-website",
    problemsSolved: [
      "Websites with clean design that remain invisible in Google search results",
      "Technical crawl issues, slow page speeds, missing sitemaps, or duplicate metadata",
      "Service pages that don't match the actual search terms customers type",
      "Weak internal linking and thin page structure making it hard for search engines to understand page relevance",
    ],
    included: [
      {
        title: "Technical SEO Foundation",
        detail: "Crawlability checks, XML sitemaps, robots.txt hygiene, canonical tags, clean semantic HTML, and Google Search Console setup.",
      },
      {
        title: "Keyword & Search Intent Research",
        detail: "Mapping real buyer and informational search queries to specific service pages and blog opportunities.",
      },
      {
        title: "On-Page SEO Optimization",
        detail: "Structuring page titles, meta descriptions, heading hierarchies (H1–H3), alt attributes, and clean URLs.",
      },
      {
        title: "Website Content Optimization",
        detail: "Refining service and informational copy so it answers visitor questions clearly without keyword stuffing.",
      },
      {
        title: "Site Structure & Internal Linking",
        detail: "Connecting related service pages, guides, and hubs logically so search engines and visitors navigate effortlessly.",
      },
      {
        title: "Page Speed & Search Performance Monitoring",
        detail: "Improving asset loading, Core Web Vitals readiness, and tracking Search Console impressions, clicks, and indexing health.",
      },
    ],
    benefits: [
      "Search-first technical clarity handled directly by developers and SEO specialists together",
      "White-hat, long-term practices aligned with modern search engine guidelines",
      "Transparent Search Console reporting in plain language",
      "Works seamlessly on new NexaVanta builds or existing client websites",
    ],
    workflow: [
      { step: "01", title: "Technical & Content Audit", detail: "Inspect indexing, page speed, metadata, and current keyword visibility." },
      { step: "02", title: "Keyword & Architecture Map", detail: "Align target search intent across service pages and content topics." },
      { step: "03", title: "Technical & On-Page Fixes", detail: "Implement speed improvements, metadata, internal links, and content upgrades." },
      { step: "04", title: "Monitor & Refine", detail: "Track Google Search Console trends and iterate based on real query data." },
    ],
    pricingNote: {
      type: "custom",
      summary: "Custom quote based on website size, technical remediation scope, and whether you need a one-time SEO foundation or ongoing monthly optimization.",
    },
    disclaimer:
      "Honest SEO commitment: We never promise guaranteed #1 rankings, instant traffic spikes, or fixed lead quotas. Search engine rankings depend on industry competition, domain history, content quality, consistency, and search engine algorithm updates.",
    faqs: [
      {
        question: "Can you guarantee first-page Google rankings?",
        answer:
          "No ethical SEO team can guarantee specific rankings because search algorithms and competitors constantly change. We guarantee rigorous technical execution, intent-driven content optimization, and transparent Search Console reporting.",
      },
      {
        question: "How long does Website SEO take to show traction?",
        answer:
          "Technical fixes and indexing improvements happen quickly, while competitive organic visibility typically builds over several months depending on niche competition and content consistency.",
      },
      {
        question: "Can you optimize a website you didn't build?",
        answer:
          "Yes. We audit and optimize WordPress, React, Shopify, and custom-built sites.",
      },
    ],
    inquiryPreset: "Website SEO",
  },
  "youtube-seo": {
    slug: "youtube-seo",
    path: "/seo/youtube-seo",
    category: "seo",
    categoryLabel: "SEO & Digital Marketing",
    categoryPath: "/seo-digital-marketing",
    title: "YouTube SEO",
    eyebrow: "SEO · YouTube Search & Discovery",
    headline: "YouTube SEO to Improve Video Searchability & Click-Through Clarity",
    intro:
      "YouTube functions as both a search engine and a recommendation system. Unlike website SEO, YouTube discoverability hinges on search intent, title clarity, thumbnail appeal, structured metadata, and how well the video delivers on its promise.",
    visualType: "seo-youtube",
    problemsSolved: [
      "Valuable videos getting buried because titles don't match how viewers search",
      "Unstructured video descriptions missing natural context, chapters, and topical clarity",
      "Weak thumbnails that fail to earn clicks when videos appear in search or suggested feeds",
      "Disorganized channels without keyword-aligned playlists or Shorts discovery strategy",
    ],
    included: [
      {
        title: "YouTube Keyword & Topic Research",
        detail: "Identifying real viewer search phrasing, evergreen tutorial topics, and underserved niche questions on YouTube.",
      },
      {
        title: "Video Title Optimization",
        detail: "Crafting clear, natural titles that pair searchable keywords with compelling viewer curiosity—without clickbait.",
      },
      {
        title: "Description, Chapters & Metadata Structure",
        detail: "Writing informative descriptions, timestamps/chapters, and relevant tags that help YouTube categorize each upload.",
      },
      {
        title: "Thumbnail Concept & Packaging Optimization",
        detail: "Aligning thumbnail visual messaging with the title so viewers instantly grasp the video's value.",
      },
      {
        title: "Channel & Playlist Optimization",
        detail: "Structuring channel keywords, About copy, and topical playlists to encourage multi-video sessions.",
      },
      {
        title: "YouTube Shorts & Content Strategy",
        detail: "Optimizing vertical Shorts titles and aligning search-friendly topics with your broader channel roadmap.",
      },
    ],
    benefits: [
      "Built specifically around YouTube's search and discovery mechanics—not recycled web SEO checklists",
      "Helps evergreen business and educational videos remain discoverable long after upload day",
      "Integrates directly with our YouTube Video Editing and Channel Management workflows",
      "Clear YouTube Studio reporting on search impressions and click behavior",
    ],
    workflow: [
      { step: "01", title: "Channel & Search Audit", detail: "Review existing videos, search traffic sources, and packaging consistency." },
      { step: "02", title: "Topic & Keyword Pipeline", detail: "Build a research-backed list of searchable video topics before filming." },
      { step: "03", title: "Packaging & Metadata", detail: "Optimize titles, thumbnails, descriptions, chapters, and playlists per release." },
      { step: "04", title: "Review Studio Signals", detail: "Evaluate search impressions, CTR, and retention to guide future uploads." },
    ],
    pricingNote: {
      type: "custom",
      summary: "Custom quote based on monthly upload count, back-catalog optimization needs, and optional thumbnail or editing add-ons.",
    },
    disclaimer:
      "Honest SEO commitment: NexaVanta Digital is independent of YouTube and does not promise guaranteed views, subscribers, or viral performance. Video discoverability depends on topic demand, competition, viewer retention, content quality, and upload consistency.",
    faqs: [
      {
        question: "How is YouTube SEO different from Website SEO?",
        answer:
          "Website SEO relies heavily on crawlable code, page speed, and site structure. YouTube SEO combines keyword research and metadata with human packaging signals—specifically title/thumbnail clarity and viewer watch behavior.",
      },
      {
        question: "Can you optimize videos we have already published?",
        answer:
          "Yes. Auditing and updating titles, descriptions, chapters, playlists, and thumbnails on existing high-value videos is often part of our initial YouTube SEO work.",
      },
      {
        question: "Do tags still matter on YouTube?",
        answer:
          "Tags play a much smaller role today than titles, descriptions, spoken content, and thumbnails—we use them accurately for spelling variations and context while focusing primary effort on high-impact factors.",
      },
    ],
    inquiryPreset: "YouTube SEO",
  },
  "instagram-seo": {
    slug: "instagram-seo",
    path: "/seo/instagram-seo",
    category: "seo",
    categoryLabel: "SEO & Digital Marketing",
    categoryPath: "/seo-digital-marketing",
    title: "Instagram SEO",
    eyebrow: "SEO · Instagram Search & Explore",
    headline: "Instagram SEO to Make Your Profile, Captions & Reels Easy to Discover",
    intro:
      "Users increasingly search directly inside Instagram for services, products, tutorials, and local providers. Instagram SEO focuses on making your profile, captions, Reels, and content topics clearly understandable to Instagram's in-app search.",
    visualType: "seo-instagram",
    problemsSolved: [
      "Profiles whose Name field and Bio don't include the core terms prospects search",
      "Short, vague captions that give Instagram zero context about what a post or Reel covers",
      "Relying on outdated walls of 30 generic hashtags instead of structured keyword relevance",
      "Inconsistent topical signals making it harder for Instagram to categorize your account",
    ],
    included: [
      {
        title: "Searchable Profile & Bio Optimization",
        detail: "Aligning your display Name field, username clarity, category label, and bio copy with core search terms.",
      },
      {
        title: "Instagram Keyword Research",
        detail: "Researching how target audiences search for your niche, services, and solutions directly inside Instagram.",
      },
      {
        title: "Caption & Content Description Optimization",
        detail: "Weaving natural, descriptive keywords into captions and custom alt text without sounding robotic.",
      },
      {
        title: "Searchable Reels Strategy",
        detail: "Aligning spoken topics, on-screen text, cover titles, and captions so Reels clearly signal their subject.",
      },
      {
        title: "Focused Hashtag Strategy",
        detail: "Using concise, genuinely relevant niche and location hashtags where appropriate rather than spammy lists.",
      },
      {
        title: "Topical Consistency & Discoverability Review",
        detail: "Building repeatable content pillars so Instagram consistently understands who should see your content.",
      },
    ],
    benefits: [
      "Tailored specifically to how Instagram in-app search and content categorization work",
      "Improves profile clarity for both human visitors and search queries",
      "Pairs naturally with Instagram Account Management and Short-Form Video Editing",
      "Grounded in practical, sustainable optimization—no gimmicks or bots",
    ],
    workflow: [
      { step: "01", title: "Profile & Niche Audit", detail: "Evaluate your bio, Name field, category, highlights, and recent captions." },
      { step: "02", title: "Keyword & Pillar Map", detail: "Define primary search phrases, niche hashtags, and repeatable topics." },
      { step: "03", title: "Caption & Reels Alignment", detail: "Apply structured keywords across captions, alt text, and Reels overlays." },
      { step: "04", title: "Track & Adjust", detail: "Review reach sources, saves, and profile visits to refine topics monthly." },
    ],
    pricingNote: {
      type: "custom",
      summary: "Custom quote available as a one-time profile & playbook optimization or as part of ongoing monthly Instagram management.",
    },
    disclaimer:
      "Honest SEO commitment: NexaVanta Digital is not affiliated with Instagram or Meta and does not promise guaranteed followers, Explore placement, or viral reach. Discoverability depends on content quality, niche competition, consistency, and audience engagement.",
    faqs: [
      {
        question: "Are hashtags still the main part of Instagram SEO?",
        answer:
          "No. Modern Instagram search looks closely at keywords in your Name field, bio, captions, on-screen Reels text, and alt text. We use targeted hashtags selectively as a supporting signal rather than a crutch.",
      },
      {
        question: "Can Instagram SEO work for local businesses?",
        answer:
          "Yes. Incorporating clear service terms, city/region context in your bio and captions, and consistent location tagging helps local prospects find you.",
      },
      {
        question: "Can we bundle Instagram SEO with Instagram Management?",
        answer:
          "Yes—combining both ensures every carousel, Reel, and caption is published with searchability built in from the start.",
      },
    ],
    inquiryPreset: "Instagram SEO",
  },
  "tiktok-seo": {
    slug: "tiktok-seo",
    path: "/seo/tiktok-seo",
    category: "seo",
    categoryLabel: "SEO & Digital Marketing",
    categoryPath: "/seo-digital-marketing",
    title: "TikTok SEO",
    eyebrow: "SEO · TikTok Search Discovery",
    headline: "TikTok SEO to Position Your Videos Around Real In-App Searches",
    intro:
      "Millions of users use TikTok's search bar to look up product reviews, tutorials, services, and answers. TikTok SEO aligns your spoken hooks, on-screen text, captions, and content planning with what people actively search on the platform.",
    visualType: "seo-tiktok",
    problemsSolved: [
      "Posting videos with one-line captions that miss searchable context",
      "Ignoring on-screen text and opening spoken keywords that TikTok uses to understand video topics",
      "Creating content purely around fleeting trends instead of evergreen searchable questions",
      "Incomplete TikTok profiles that fail to clarify what the business or creator offers",
    ],
    included: [
      {
        title: "TikTok Search & Keyword Research",
        detail: "Mapping real TikTok search bar queries, related searches, and audience questions in your niche.",
      },
      {
        title: "Search-Focused Content Planning",
        detail: "Planning video topics specifically designed to answer high-intent queries viewers type into TikTok.",
      },
      {
        title: "On-Screen Text & Spoken Hook Alignment",
        detail: "Structuring opening verbal cues and clean native on-screen titles so TikTok indexes the exact subject.",
      },
      {
        title: "Video Caption & Description Optimization",
        detail: "Writing natural, keyword-rich captions and focused hashtags that reinforce video relevance.",
      },
      {
        title: "TikTok Profile & Playlist Organization",
        detail: "Optimizing bio copy, searchable profile naming, and topical video playlists for deeper viewing.",
      },
      {
        title: "Discoverability Review",
        detail: "Monitoring search-sourced views, saves, and comment questions to expand your search topic map.",
      },
    ],
    benefits: [
      "Designed specifically for TikTok's multimodal indexing (speech, on-screen text, captions, and profile)",
      "Builds a library of evergreen searchable clips rather than relying solely on short-lived trends",
      "Pairs seamlessly with Short-Form Video Editing and TikTok Account Management",
      "Honest expectations focused on long-term discoverability",
    ],
    workflow: [
      { step: "01", title: "Search Landscape Research", detail: "Identify what target buyers and viewers actively search on TikTok." },
      { step: "02", title: "Search-Driven Briefs", detail: "Outline hooks, on-screen headlines, and talking points per video." },
      { step: "03", title: "Optimize Every Layer", detail: "Align on-screen text, captions, cover titles, playlists, and profile bio." },
      { step: "04", title: "Measure & Expand", detail: "Review search traffic signals and turn viewer comments into new searchable videos." },
    ],
    pricingNote: {
      type: "custom",
      summary: "Custom quote available as a TikTok SEO strategy & audit or integrated into ongoing monthly TikTok management.",
    },
    disclaimer:
      "Honest SEO commitment: NexaVanta Digital is independent of TikTok and never promises viral videos, guaranteed views, or fixed follower numbers. Search discoverability depends on competition, video retention, content quality, and consistent publishing.",
    faqs: [
      {
        question: "How is TikTok SEO different from Instagram or YouTube SEO?",
        answer:
          "TikTok relies heavily on how quickly a video establishes its topic through spoken words, native on-screen text in the opening seconds, and descriptive captions, paired with short-form completion behavior.",
      },
      {
        question: "Do we need to say the keyword out loud in the video?",
        answer:
          "Speaking the core topic naturally in the opening hook—alongside matching on-screen text and a clear caption—helps both viewers and TikTok's automatic transcription understand the video immediately.",
      },
      {
        question: "Can you combine TikTok SEO with editing and account management?",
        answer:
          "Yes. Bundling TikTok SEO with Short-Form Editing and Management keeps scripting, on-screen text, captions, and publishing completely aligned.",
      },
    ],
    inquiryPreset: "TikTok SEO",
  },
};

export const ALL_INQUIRY_SERVICES = [
  { group: "Web Development & Digital Solutions", items: ["Business Website", "E-Commerce Store", "Custom Software / Web App", "Website Redesign / Upgrade", "Website Maintenance (Care Plan)"] },
  { group: "Social Media Management", items: ["YouTube Channel Management", "TikTok Account Management", "Instagram Account Management", "Facebook Page Management"] },
  { group: "Video Editing & Content Creation", items: ["YouTube Video Editing", "Short-Form Video Editing (Reels/TikTok/Shorts)", "Thumbnails & Social Graphics", "Copywriting & Blog Content"] },
  { group: "SEO & Digital Marketing", items: ["Website SEO", "YouTube SEO", "Instagram SEO", "TikTok SEO"] },
];

export const ALL_PLATFORMS = ["Website", "YouTube", "TikTok", "Instagram", "Facebook"];
