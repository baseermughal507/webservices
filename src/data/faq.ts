export interface FAQCategory {
  id: string;
  title: string;
  description: string;
  items: { question: string; answer: string }[];
}

export const FAQ_CATEGORIES: FAQCategory[] = [
  {
    id: "services",
    title: "Services & Working Together",
    description: "How NexaVanta Digital structures single-service and multi-service engagements.",
    items: [
      {
        question: "What services does NexaVanta Digital provide?",
        answer:
          "We operate across four core digital pillars: (1) Social Media Management (YouTube, TikTok, Instagram, Facebook), (2) Video Editing & Content Creation (long-form YouTube, short-form Reels/TikTok/Shorts, thumbnails, graphics, copywriting), (3) Web Development & Digital Solutions (business websites, WordPress sites, online stores, custom web apps, redesigns, maintenance), and (4) Platform-Specific SEO (Website SEO, YouTube SEO, Instagram SEO, and TikTok SEO).",
      },
      {
        question: "Can I hire NexaVanta Digital for a single service, or combine multiple services?",
        answer:
          "Both. You can hire us for a single focused project—such as a business website or YouTube video editing—or bundle multiple services (for example, website development paired with Instagram management, short-form editing, and SEO) with special multi-service bundle savings.",
      },
      {
        question: "Do I need to understand the technical side?",
        answer:
          "No. Explain your goals and challenges in your own words. We recommend the right technical and creative approach in plain language and handle the implementation.",
      },
      {
        question: "How do we communicate during a project?",
        answer:
          "We communicate via WhatsApp, phone, email, or video calls depending on what is easiest for you. We typically respond to all inquiries within 24 hours.",
      },
    ],
  },
  {
    id: "web-dev",
    title: "Website Development & Custom Software",
    description: "Timelines, technologies, redesigns, and post-launch support.",
    items: [
      {
        question: "What types of websites and software do you build?",
        answer:
          "We build custom-coded websites (React, Vite, Tailwind CSS, shadcn/ui), WordPress & WooCommerce websites, e-commerce online stores, booking systems, customer portals, dashboards, and custom web applications. We also redesign, speed-optimize, and maintain existing websites.",
      },
      {
        question: "How long does a web development project take?",
        answer:
          "A landing page or small business website typically takes 1 to 2 weeks. A full multi-page business website or online store usually takes 3 to 6 weeks. Larger custom web applications are scoped in clear milestone stages. Your written quote includes a realistic schedule for your specific project.",
      },
      {
        question: "Do you build both WordPress and custom-coded websites?",
        answer:
          "Yes. We build custom-coded sites using React, Vite, Tailwind CSS, and shadcn/ui for speed and modern UI flexibility, as well as full WordPress/WooCommerce CMS sites when you prefer managing pages, blogs, and products through WordPress.",
      },
      {
        question: "What happens after my website launches?",
        answer:
          "We provide post-launch support and handover guidance so you can confidently operate your site, and we also offer ongoing maintenance plans for updates, security checks, speed optimization, and content changes.",
      },
    ],
  },
  {
    id: "social-video",
    title: "Social Media Management & Video Editing",
    description: "Channel management across YouTube, TikTok, Instagram, Facebook, and creative production.",
    items: [
      {
        question: "Which social media platforms do you manage?",
        answer:
          "We provide dedicated management for YouTube channels, TikTok accounts, Instagram accounts, and Facebook Pages—covering content planning, calendars, scheduling, publishing, community engagement, and performance reporting.",
      },
      {
        question: "What do you need from us to manage social media or edit videos?",
        answer:
          "We start with your brand guidelines (logo, colors, tone of voice), goals, and any raw photos, clips, or product footage you want featured. For video editing, you share raw clips via cloud storage; we can also provide filming prompts and outlines to make recording simple.",
      },
      {
        question: "Do we review posts and video edits before they are published?",
        answer:
          "Yes. Content calendars, captions, graphics, and edited videos go through a structured review and approval step before anything is published on your accounts.",
      },
      {
        question: "What video formats and editing tools do you work with?",
        answer:
          "We edit 16:9 long-form YouTube videos, promotional videos, and 9:16 vertical short-form videos for TikTok, Instagram Reels, YouTube Shorts, and Facebook—including captions/subtitles, audio cleanup, B-roll, motion callouts, and thumbnails using tools including Adobe Premiere Pro, CapCut, and InShot.",
      },
      {
        question: "Are you officially partnered with YouTube, TikTok, Instagram, or Facebook?",
        answer:
          "No. NexaVanta Digital is an independent digital agency. We manage accounts and create content following each platform's best practices without claiming official platform affiliation.",
      },
    ],
  },
  {
    id: "seo",
    title: "SEO (Website, YouTube, Instagram & TikTok)",
    description: "How platform-specific search optimization works and honest expectations.",
    items: [
      {
        question: "Why do you offer separate SEO services for Websites, YouTube, Instagram, and TikTok?",
        answer:
          "Each platform indexes and ranks content differently. Website SEO focuses on technical crawlability, site architecture, page speed, and Google search intent. YouTube SEO combines keyword research, descriptions, chapters, and thumbnail/title click clarity. Instagram SEO aligns searchable bio/name fields, captions, alt text, and Reels topics. TikTok SEO pairs spoken hooks, on-screen text, captions, and search-focused topics.",
      },
      {
        question: "Do you guarantee #1 Google rankings, viral videos, or specific follower counts?",
        answer:
          "No. Search rankings, views, followers, leads, and sales depend on market competition, content quality, audience demand, publishing consistency, and platform algorithms. We commit to disciplined execution, platform-accurate strategy, and transparent reporting.",
      },
      {
        question: "Can you improve SEO on our existing website or existing social accounts?",
        answer:
          "Yes. We audit existing websites, YouTube channels, Instagram profiles, and TikTok accounts to fix foundational gaps and build an ongoing search-focused roadmap.",
      },
    ],
  },
  {
    id: "pricing-ownership",
    title: "Pricing, Payment Terms & Ownership",
    description: "Transparent quotes, multi-service bundles, confidentiality, and ownership.",
    items: [
      {
        question: "How is pricing structured across your services?",
        answer:
          "We offer three clear full-service packages—Basic ($375), Standard ($750), and Premium ($1,500)—combining website development, Website SEO, YouTube & short-form video editing, and social media management. You can also request a custom standalone quote for any individual service.",
      },
      {
        question: "How do payment terms work?",
        answer:
          "Payment milestones and accepted payment methods are confirmed clearly in writing in your project proposal before work starts, so there are never surprise charges.",
      },
      {
        question: "Who owns the website, code, accounts, and creative assets?",
        answer:
          "You do. Upon final payment, full ownership of custom code, designs, website assets, and deliverables transfers to you. For social media management, you always retain primary ownership of your accounts.",
      },
      {
        question: "Do you sign confidentiality agreements (NDAs)?",
        answer:
          "Yes. We are happy to sign an NDA before you share confidential project details or business plans.",
      },
    ],
  },
];
