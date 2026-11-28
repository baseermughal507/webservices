import { Link } from "react-router-dom";
import { ArrowRight, Globe, Search, CheckCircle2, Info } from "lucide-react";
import { FaYoutube, FaInstagram, FaTiktok } from "react-icons/fa";
import { ServiceCategoryVisual } from "@/components/visuals/ServiceVisuals";
import CTABanner from "@/components/sections/CTABanner";
import { useSEO } from "@/hooks/useSEO";

const SEO_PLATFORMS = [
  {
    name: "Website SEO",
    path: "/seo/website-seo",
    icon: Globe,
    badge: "Google & Search Engines",
    summary:
      "Technical SEO, site architecture, internal linking, page speed optimization, keyword research, and on-page content structure built to strengthen organic visibility on Google.",
    keyFocus: ["Technical crawl & Core Web Vitals", "On-page titles, headings & copy", "Internal linking & Search Console"],
  },
  {
    name: "YouTube SEO",
    path: "/seo/youtube-seo",
    icon: FaYoutube,
    badge: "YouTube Search & Suggested",
    summary:
      "YouTube keyword research, natural searchable titles, structured descriptions with chapters, thumbnail packaging alignment, playlists, and Shorts discoverability.",
    keyFocus: ["YouTube search intent & titles", "Descriptions, chapters & metadata", "Thumbnail & channel structure"],
  },
  {
    name: "Instagram SEO",
    path: "/seo/instagram-seo",
    icon: FaInstagram,
    badge: "Instagram Search & Explore",
    summary:
      "Searchable profile Name and bio fields, Instagram keyword research, descriptive natural captions, custom alt text, searchable Reels structure, and selective niche hashtags.",
    keyFocus: ["Searchable bio & profile fields", "Keyword-clear captions & alt text", "Searchable Reels & topical pillars"],
  },
  {
    name: "TikTok SEO",
    path: "/seo/tiktok-seo",
    icon: FaTiktok,
    badge: "TikTok Search Bar",
    summary:
      "TikTok search query research, spoken opening hooks aligned with native on-screen text, keyword-rich captions, playlists, and search-focused video planning.",
    keyFocus: ["TikTok search bar query mapping", "Spoken + on-screen text alignment", "Captions, profile & playlists"],
  },
];

const COMPARISON_ROWS = [
  {
    platform: "Website SEO",
    primarySignals: "Crawlable code, page speed, internal links, content depth & search intent",
    keyDeliverables: "Technical audit, sitemap/canonicals, on-page optimization, Search Console tracking",
    path: "/seo/website-seo",
  },
  {
    platform: "YouTube SEO",
    primarySignals: "Searchable title + thumbnail appeal, structured descriptions, chapters & viewer retention",
    keyDeliverables: "Topic/keyword pipeline, title & thumbnail alignment, chapters, playlists & Studio review",
    path: "/seo/youtube-seo",
  },
  {
    platform: "Instagram SEO",
    primarySignals: "Searchable Name/bio fields, natural caption keywords, Reels text & alt text",
    keyDeliverables: "Profile optimization, caption keyword framework, Reels topic map & focused hashtags",
    path: "/seo/instagram-seo",
  },
  {
    platform: "TikTok SEO",
    primarySignals: "Opening spoken keywords, native on-screen text, caption context & completion behavior",
    keyDeliverables: "Search-driven content briefs, on-screen headline guides, captions & topical playlists",
    path: "/seo/tiktok-seo",
  },
];

export default function SeoOverviewPage() {
  useSEO({
    title: "SEO & Digital Marketing — Website, YouTube, Instagram & TikTok SEO",
    description:
      "Platform-specific SEO services tailored separately for Websites (Google), YouTube, Instagram, and TikTok. Honest, white-hat optimization focused on long-term discoverability.",
    path: "/seo-digital-marketing",
  });

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy text-white relative overflow-hidden border-b border-navy-700/80">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
        <div className="container-agency relative py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="section-eyebrow-dark">04 · SEO &amp; Digital Marketing</span>
              <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white leading-tight">
                Platform-specific SEO for Websites, YouTube, Instagram, and TikTok.
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                People no longer search in only one place—and every platform ranks content differently. NexaVanta Digital builds distinct, tailored SEO strategies for Google, YouTube, Instagram, and TikTok to improve genuine discoverability.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/contact?service=SEO"
                  className="inline-flex items-center gap-2 bg-electric hover:bg-electric-dark text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-all shadow-accent"
                >
                  Request an SEO Quote <ArrowRight className="w-4 h-4" />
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
              <ServiceCategoryVisual type="seo-website" />
            </div>
          </div>
        </div>
      </section>

      {/* Four Dedicated Platform SEO Cards */}
      <section className="section-space">
        <div className="container-agency">
          <div className="max-w-2xl mb-12">
            <span className="section-eyebrow">Four Distinct Disciplines</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy mt-2">
              We never recycle one generic SEO checklist across platforms
            </h2>
            <p className="text-slate-600 mt-3">
              Explore our individual platform SEO pages to see the specific signals, deliverables, and workflows for each channel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SEO_PLATFORMS.map((p) => (
              <div key={p.path} className="editorial-card p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-lg bg-navy text-white flex items-center justify-center">
                      <p.icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded bg-electric/10 text-electric text-[11px] font-mono font-semibold">
                      {p.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-navy mb-2.5">{p.name}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{p.summary}</p>
                  <ul className="space-y-2 mb-6">
                    {p.keyFocus.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-tealbrand shrink-0" />
                        <span>{f}</span>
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

      {/* Side-by-Side Platform SEO Comparison */}
      <section className="section-space bg-white border-y border-border/80">
        <div className="container-agency">
          <div className="max-w-2xl mb-10">
            <span className="section-eyebrow">Strategy Comparison</span>
            <h2 className="text-3xl font-display font-bold text-navy mt-2">
              How SEO differs across Websites, YouTube, Instagram &amp; TikTok
            </h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border bg-white shadow-subtle">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-slate-50 border-b border-border text-xs font-mono uppercase tracking-wider text-slate-500">
                  <th className="py-4 px-5">Platform</th>
                  <th className="py-4 px-5">Primary Ranking &amp; Discovery Signals</th>
                  <th className="py-4 px-5">Core NexaVanta Deliverables</th>
                  <th className="py-4 px-5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.platform} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 px-5 font-display font-bold text-navy whitespace-nowrap">{row.platform}</td>
                    <td className="py-4 px-5 text-slate-600">{row.primarySignals}</td>
                    <td className="py-4 px-5 text-slate-700">{row.keyDeliverables}</td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <Link to={row.path} className="text-xs font-semibold text-electric hover:text-electric-dark inline-flex items-center gap-1">
                        View <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Honest SEO Transparency Notice */}
          <div className="mt-8 p-6 rounded-xl bg-slate-50 border border-border flex items-start gap-4">
            <div className="w-9 h-9 rounded-lg bg-electric/10 text-electric flex items-center justify-center shrink-0">
              <Info className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-display font-bold text-navy flex items-center gap-2">
                <Search className="w-4 h-4 text-tealbrand" /> Our Honest SEO Policy
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                NexaVanta Digital never promises guaranteed search rankings, viral videos, fixed follower counts, views, leads, or sales. Organic visibility across Google, YouTube, Instagram, and TikTok depends on industry competition, content quality, publishing consistency, technical foundations, and platform algorithm changes. What we guarantee is disciplined execution, platform-accurate strategy, and honest reporting.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Want to improve discoverability across search and social?"
        description="Tell us which platforms matter most to your audience—your website, YouTube, Instagram, TikTok, or all four—and we'll prepare a custom SEO plan."
        primaryTo="/contact?service=SEO"
      />
    </div>
  );
}
