import { Link } from "react-router-dom";
import { ArrowRight, Calendar, CheckCircle2, Info, Users, BarChart3, Clock, MessageCircle } from "lucide-react";
import { FaYoutube, FaTiktok, FaInstagram, FaFacebookF } from "react-icons/fa";
import { ServiceCategoryVisual } from "@/components/visuals/ServiceVisuals";
import VideoShowcaseGrid from "@/components/sections/VideoShowcaseGrid";
import { VIDEO_SAMPLES } from "@/data/portfolio";
import CTABanner from "@/components/sections/CTABanner";
import { useSEO } from "@/hooks/useSEO";

const PLATFORMS = [
  {
    name: "YouTube Management",
    path: "/social-media-management/youtube",
    icon: FaYoutube,
    accent: "text-red-600 bg-red-50",
    summary:
      "End-to-end YouTube channel operations covering upload calendars, chapters, cards/end screens, playlists, Shorts coordination, and comment moderation.",
    highlights: ["Long-form & Shorts scheduling", "Channel layout & playlists", "Community care & Studio reports"],
  },
  {
    name: "TikTok Management",
    path: "/social-media-management/tiktok",
    icon: FaTiktok,
    accent: "text-navy bg-slate-100",
    summary:
      "Consistent TikTok account management focused on short-form content calendars, keyword-aligned captions, cover framing, and responsive comment engagement.",
    highlights: ["Profile & pinned video structure", "Short-form planning & hooks", "Comment & audience care"],
  },
  {
    name: "Instagram Management",
    path: "/social-media-management/instagram",
    icon: FaInstagram,
    accent: "text-pink-600 bg-pink-50",
    summary:
      "Cohesive visual and editorial management across Instagram Reels, carousels, static posts, Story highlights, and DM/comment triage.",
    highlights: ["Reels, carousels & Stories", "Cohesive grid & highlight design", "Caption writing & scheduling"],
  },
  {
    name: "Facebook Management",
    path: "/social-media-management/facebook",
    icon: FaFacebookF,
    accent: "text-blue-600 bg-blue-50",
    summary:
      "Structured Facebook Page management that keeps your business credible, active, and responsive across graphic updates, native video, and customer inquiries.",
    highlights: ["Page audit & CTA alignment", "Native video & scheduled posts", "Comment & inquiry routing"],
  },
];

const CORE_CAPABILITIES = [
  { icon: Calendar, title: "Content Planning & Calendars", detail: "Monthly topic pillars and scheduled publishing calendars approved before anything goes live." },
  { icon: Clock, title: "Publishing & Scheduling", detail: "Consistent posting across your chosen channels aligned to audience time zones." },
  { icon: MessageCircle, title: "Audience & Community Management", detail: "Thoughtful comment replies, spam moderation, and inquiry routing in your brand voice." },
  { icon: Users, title: "Social Media Strategy", detail: "Platform-appropriate positioning connecting your channels to your business goals and website." },
  { icon: BarChart3, title: "Performance Reporting", detail: "Plain-language monthly summaries covering reach, engagement trends, and next-month refinements." },
];

export default function SocialMediaOverviewPage() {
  useSEO({
    title: "Social Media Management — YouTube, TikTok, Instagram & Facebook",
    description:
      "Professional social media management for YouTube, TikTok, Instagram, and Facebook—including content calendars, scheduling, community engagement, and transparent reporting.",
    path: "/social-media-management",
  });

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy text-white relative overflow-hidden border-b border-navy-700/80">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
        <div className="container-agency relative py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="section-eyebrow-dark">01 · Social Media Management</span>
              <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white leading-tight">
                Consistent, professionally managed social channels—without the daily chaos.
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                NexaVanta Digital plans, schedules, publishes, and manages your presence across YouTube, TikTok, Instagram, and Facebook so your brand stays visible, cohesive, and responsive every week.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/contact?service=Social+Media+Management"
                  className="inline-flex items-center gap-2 bg-electric hover:bg-electric-dark text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-all shadow-accent"
                >
                  Request a Custom Quote <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/book-a-call"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors"
                >
                  Book a Free 30-Min Call
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <ServiceCategoryVisual type="instagram-mgmt" />
            </div>
          </div>
        </div>
      </section>

      {/* Platform-Specific Dedicated Pages */}
      <section className="section-space">
        <div className="container-agency">
          <div className="max-w-2xl mb-12">
            <span className="section-eyebrow">Platform Management</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy mt-2">
              Dedicated strategies for each social platform
            </h2>
            <p className="text-slate-600 mt-3">
              Every platform has its own format expectations and audience behavior. Explore our dedicated management pages below.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PLATFORMS.map((p) => (
              <div key={p.path} className="editorial-card p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${p.accent}`}>
                      <p.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-display font-bold text-navy">{p.name}</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{p.summary}</p>
                  <ul className="space-y-2 mb-6">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-tealbrand shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  to={p.path}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric hover:text-electric-dark pt-4 border-t border-border/70"
                >
                  Explore {p.name} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Management Capabilities */}
      <section className="section-space bg-white border-y border-border/80">
        <div className="container-agency">
          <div className="max-w-2xl mb-12">
            <span className="section-eyebrow">Included Operations</span>
            <h2 className="text-3xl font-display font-bold text-navy mt-2">
              How we keep your social presence consistent
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_CAPABILITIES.map((cap) => (
              <div key={cap.title} className="editorial-card p-6">
                <div className="w-10 h-10 rounded-lg bg-electric/10 text-electric flex items-center justify-center mb-4">
                  <cap.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-display font-bold text-navy mb-2">{cap.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{cap.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 p-5 rounded-xl bg-slate-50 border border-border flex items-start gap-3.5">
            <Info className="w-5 h-5 text-electric shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              NexaVanta Digital is an independent agency and does not claim official partnerships with YouTube, TikTok, Instagram, or Facebook. Pricing is quoted custom based on the number of platforms, publishing frequency, creative editing volume, and engagement scope.
            </p>
          </div>
        </div>
      </section>

      {/* Social Media Short-Form Video Examples */}
      <section className="section-space">
        <div className="container-agency">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="section-eyebrow">Social Content In Action</span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy mt-2">
                Short-form reels &amp; videos built for social feeds
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2">
                Vertical 9:16 content formatted for Instagram Reels, TikTok, YouTube Shorts, and Facebook Video—streaming silently on scroll.
              </p>
            </div>
            <Link
              to="/video-editing"
              className="text-sm font-semibold text-electric hover:text-electric-dark inline-flex items-center gap-1 shrink-0"
            >
              Explore Video Editing <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <VideoShowcaseGrid samples={VIDEO_SAMPLES} />
        </div>
      </section>

      <CTABanner
        title="Ready for reliable, brand-consistent social media management?"
        description="Manage one platform or combine YouTube, TikTok, Instagram, and Facebook alongside video editing and SEO."
        primaryTo="/contact?service=Social+Media+Management"
      />
    </div>
  );
}
