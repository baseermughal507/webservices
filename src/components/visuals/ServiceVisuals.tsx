import { useState } from "react";
import {
  CheckCircle2,
  Globe,
  ShoppingCart,
  Database,
  RefreshCw,
  Search,
  Play,
  Calendar,
  Hash,
  FileText,
  Sliders,
  Sparkles,
  Smartphone,
  Monitor,
} from "lucide-react";
import type { SubServiceConfig } from "@/data/services";

interface VisualProps {
  type: SubServiceConfig["visualType"];
}

export function ServiceCategoryVisual({ type }: VisualProps) {
  const [aspectMode, setAspectMode] = useState<"16:9" | "9:16">(
    type === "video-short" ? "9:16" : "16:9"
  );

  // 1. SOCIAL MEDIA MANAGEMENT VISUALS
  if (type === "youtube-mgmt" || type === "tiktok-mgmt" || type === "instagram-mgmt" || type === "facebook-mgmt") {
    const platformMeta = {
      "youtube-mgmt": {
        label: "YouTube Channel Calendar",
        badge: "Long-Form + Shorts",
        rows: [
          { day: "Mon", item: "Long-Form Episode · Chapters & Thumbnail", state: "Approved" },
          { day: "Wed", item: "YouTube Short #1 · Highlight Clip", state: "Scheduled" },
          { day: "Fri", item: "Community Post + Comment Moderation", state: "Active" },
          { day: "Sun", item: "YouTube Short #2 · FAQ Answer", state: "In Review" },
        ],
      },
      "tiktok-mgmt": {
        label: "TikTok Publishing Queue",
        badge: "Short-Form Vertical",
        rows: [
          { day: "Mon", item: "Educational Hook · Search Keyword Caption", state: "Scheduled" },
          { day: "Tue", item: "Behind-the-Scenes Process Clip", state: "Approved" },
          { day: "Thu", item: "Customer FAQ Video Reply", state: "In Review" },
          { day: "Sat", item: "Service Showcase · Safe-Zone Captions", state: "Planned" },
        ],
      },
      "instagram-mgmt": {
        label: "Instagram Grid & Reels Planner",
        badge: "Reels · Carousels · Stories",
        rows: [
          { day: "Mon", item: "Educational Carousel (6 Slides) + Alt Text", state: "Scheduled" },
          { day: "Wed", item: "Vertical Reel + Custom Cover Frame", state: "Approved" },
          { day: "Thu", item: "Story Sequence · Highlights Update", state: "Active" },
          { day: "Sat", item: "Brand Authority Post + Comment Care", state: "In Review" },
        ],
      },
      "facebook-mgmt": {
        label: "Facebook Page Operations Board",
        badge: "Page Updates · Native Video",
        rows: [
          { day: "Mon", item: "Service Spotlight Graphic + Website Link", state: "Scheduled" },
          { day: "Wed", item: "Native Video Clip · Captioned", state: "Approved" },
          { day: "Fri", item: "Community Update + Comment Routing", state: "Active" },
          { day: "Sat", item: "FAQ Post + Messenger Response Guide", state: "Planned" },
        ],
      },
    }[type];

    return (
      <div className="rounded-xl bg-navy text-white border border-navy-700/80 shadow-navy overflow-hidden">
        <div className="px-5 py-3.5 bg-navy-950/70 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-200">
            <Calendar className="w-4 h-4 text-tealbrand-light" />
            <span>{platformMeta.label}</span>
          </div>
          <span className="px-2.5 py-0.5 rounded bg-electric/20 border border-electric/30 text-[10px] font-mono text-blue-200">
            {platformMeta.badge}
          </span>
        </div>
        <div className="p-5 space-y-2.5">
          {platformMeta.rows.map((row) => (
            <div
              key={row.day + row.item}
              className="flex items-center justify-between gap-3 p-3 rounded-lg bg-navy-800/80 border border-white/8"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-[11px] font-semibold text-tealbrand-light w-9 shrink-0">
                  {row.day}
                </span>
                <span className="text-xs sm:text-sm text-slate-100 truncate">{row.item}</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-white/8 border border-white/10 text-[10px] font-mono text-slate-200 shrink-0">
                {row.state}
              </span>
            </div>
          ))}
          <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>Workflow demonstration · Client approval required before publish</span>
            <span className="text-tealbrand-light">Managed</span>
          </div>
        </div>
      </div>
    );
  }

  // 2. VIDEO EDITING & CONTENT CREATION VISUALS
  if (type === "video-youtube" || type === "video-short" || type === "video-social") {
    return (
      <div className="rounded-xl bg-navy text-white border border-navy-700/80 shadow-navy overflow-hidden">
        <div className="px-5 py-3 bg-navy-950/80 border-b border-white/10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-200">
            <Sliders className="w-4 h-4 text-electric-light" />
            <span>
              {type === "video-social"
                ? "Creative Asset & Content Suite"
                : "Post-Production Timeline Preview"}
            </span>
          </div>
          {type !== "video-social" && (
            <div className="inline-flex rounded-md bg-navy-800 p-0.5 border border-white/10 text-[10px] font-mono">
              <button
                type="button"
                onClick={() => setAspectMode("16:9")}
                className={`px-2 py-0.5 rounded flex items-center gap-1 transition-colors ${
                  aspectMode === "16:9" ? "bg-electric text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                <Monitor className="w-3 h-3" /> 16:9
              </button>
              <button
                type="button"
                onClick={() => setAspectMode("9:16")}
                className={`px-2 py-0.5 rounded flex items-center gap-1 transition-colors ${
                  aspectMode === "9:16" ? "bg-electric text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                <Smartphone className="w-3 h-3" /> 9:16
              </button>
            </div>
          )}
        </div>

        <div className="p-5 space-y-4">
          {type === "video-social" ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { icon: Sparkles, title: "Carousel Kit", desc: "Editorial slides sized 4:5 with clear visual hierarchy" },
                { icon: Play, title: "Thumbnail Frame", desc: "High-contrast 16:9 packaging readable on mobile" },
                { icon: FileText, title: "Brand Copy", desc: "Plain-language web headlines, captions & blog drafts" },
              ].map((card) => (
                <div key={card.title} className="p-3.5 rounded-lg bg-navy-800/80 border border-white/10 space-y-2">
                  <card.icon className="w-4 h-4 text-tealbrand-light" />
                  <div className="text-xs font-display font-semibold text-white">{card.title}</div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          ) : (
            <>
              {/* Viewport frame */}
              <div className="flex justify-center">
                <div
                  className={`rounded-lg bg-navy-950 border border-white/12 relative flex flex-col items-center justify-center p-4 transition-all duration-300 ${
                    aspectMode === "9:16" ? "w-44 h-60" : "w-full h-36"
                  }`}
                >
                  <div className="absolute top-2 left-2.5 text-[9px] font-mono text-tealbrand-light">
                    SAFE ZONE · {aspectMode}
                  </div>
                  <div className="w-10 h-10 rounded-full bg-electric/25 border border-electric/50 flex items-center justify-center mb-2">
                    <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                  </div>
                  <div className="px-2.5 py-1 rounded bg-white/10 text-[10px] font-mono text-white text-center">
                    Proofread Captions &amp; Brand Callout
                  </div>
                </div>
              </div>

              {/* Multi-track NLE strip */}
              <div className="space-y-1.5 font-mono text-[10px]">
                <div className="flex items-center gap-2">
                  <span className="w-9 text-slate-400">VIDEO</span>
                  <div className="flex-1 h-5 rounded bg-navy-950 border border-white/10 p-0.5 flex gap-1">
                    <div className="w-1/4 bg-electric/80 rounded-sm px-1.5 flex items-center text-[9px] text-white">Hook</div>
                    <div className="w-2/4 bg-electric/50 rounded-sm px-1.5 flex items-center text-[9px] text-blue-100">A-Roll + B-Roll Cuts</div>
                    <div className="w-1/4 bg-electric/35 rounded-sm px-1.5 flex items-center text-[9px] text-blue-100">CTA</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-9 text-slate-400">CAPT</span>
                  <div className="flex-1 h-5 rounded bg-navy-950 border border-white/10 p-0.5 flex gap-1">
                    <div className="w-1/3 bg-tealbrand/75 rounded-sm" />
                    <div className="w-1/3 bg-tealbrand/60 rounded-sm" />
                    <div className="w-1/3 bg-tealbrand/45 rounded-sm" />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  // 3. WEB DEVELOPMENT VISUALS
  if (type === "web-business" || type === "web-ecommerce" || type === "web-custom" || type === "web-redesign") {
    const webMeta = {
      "web-business": {
        icon: Globe,
        bar: "yourbusiness.com",
        tag: "Business Website",
        checks: ["Custom brand UI (no template bloat)", "Mobile-first responsive layout", "Contact form + WhatsApp + Google setup"],
      },
      "web-ecommerce": {
        icon: ShoppingCart,
        bar: "store.yourbrand.com/checkout",
        tag: "Online Store",
        checks: ["Product catalog & mobile cart", "Stripe, PayPal & local gateways", "Admin order & inventory dashboard"],
      },
      "web-custom": {
        icon: Database,
        bar: "portal.yourbusiness.com/dashboard",
        tag: "Custom Web App",
        checks: ["Role-based staff & client logins", "Structured database & API connections", "Weekly working demos & full IP ownership"],
      },
      "web-redesign": {
        icon: RefreshCw,
        bar: "staging → production · zero downtime",
        tag: "Redesign & Speed",
        checks: ["Technical & speed audit before rebuild", "Safe content & URL migration", "Measured load-time improvements"],
      },
    }[type];

    const Icon = webMeta.icon;
    return (
      <div className="rounded-xl bg-navy text-white border border-navy-700/80 shadow-navy overflow-hidden">
        <div className="px-4 py-3 bg-navy-950/80 border-b border-white/10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-500/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-500/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-500/60" />
          </div>
          <div className="flex items-center gap-2 px-3 py-1 rounded bg-white/5 border border-white/10 text-[11px] font-mono text-slate-200 truncate">
            <Icon className="w-3.5 h-3.5 text-tealbrand-light shrink-0" />
            <span className="truncate">{webMeta.bar}</span>
          </div>
          <span className="text-[10px] font-mono text-electric-light shrink-0">{webMeta.tag}</span>
        </div>
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="col-span-2 rounded-lg bg-navy-800/80 border border-white/10 p-3.5 space-y-2">
              <div className="h-2.5 w-24 rounded bg-electric/75" />
              <div className="h-2 w-full rounded bg-white/15" />
              <div className="h-2 w-4/5 rounded bg-white/10" />
              <div className="pt-2 flex gap-2">
                <div className="h-6 w-20 rounded bg-electric text-[10px] font-mono flex items-center justify-center">Primary CTA</div>
                <div className="h-6 w-16 rounded border border-white/20 text-[10px] font-mono flex items-center justify-center text-slate-300">Explore</div>
              </div>
            </div>
            <div className="rounded-lg bg-navy-800/80 border border-white/10 p-3 flex flex-col justify-between">
              <div className="text-[10px] font-mono text-tealbrand-light">MOBILE</div>
              <div className="space-y-1.5">
                <div className="h-1.5 w-full rounded bg-white/20" />
                <div className="h-1.5 w-3/4 rounded bg-white/15" />
                <div className="h-6 w-full rounded bg-tealbrand/25 border border-tealbrand/40" />
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-1">
            {webMeta.checks.map((c) => (
              <div key={c} className="flex items-center gap-2 text-xs text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-tealbrand-light shrink-0" />
                <span>{c}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 4. PLATFORM-SPECIFIC SEO ANATOMY VISUALS
  const seoMeta = {
    "seo-website": {
      header: "Website SEO · Google Search Anatomy",
      query: "custom business website development",
      layers: [
        { label: "Technical Crawl", detail: "Clean semantic HTML, sitemap.xml, canonicals & fast page speed" },
        { label: "On-Page Signals", detail: "Intent-matched H1–H3 hierarchy, meta titles & clear service copy" },
        { label: "Internal Linking", detail: "Logical topic clusters connecting hubs, service pages & guides" },
      ],
    },
    "seo-youtube": {
      header: "YouTube SEO · Discovery & Packaging Anatomy",
      query: "how to structure a product demo video",
      layers: [
        { label: "Title + Thumbnail", detail: "Search-aligned title paired with legible, high-contrast thumbnail" },
        { label: "Metadata & Chapters", detail: "Context-rich description, timestamps, playlists & accurate tags" },
        { label: "Retention Delivery", detail: "Strong opening hook fulfilling the exact viewer search intent" },
      ],
    },
    "seo-instagram": {
      header: "Instagram SEO · In-App Search Anatomy",
      query: "minimalist brand design studio",
      layers: [
        { label: "Profile Fields", detail: "Searchable Name field, category label & keyword-clear bio" },
        { label: "Captions & Alt Text", detail: "Descriptive natural-language captions + custom accessibility alt text" },
        { label: "Reels & Hashtags", detail: "Topical on-screen titles paired with selective niche hashtags" },
      ],
    },
    "seo-tiktok": {
      header: "TikTok SEO · Multimodal Search Anatomy",
      query: "small business video editing tips",
      layers: [
        { label: "Spoken + On-Screen", detail: "Core search phrase spoken early and reinforced in native text" },
        { label: "Caption Context", detail: "Clear, searchable caption description aligned with query intent" },
        { label: "Playlists & Profile", detail: "Grouped topical playlists and search-ready profile bio" },
      ],
    },
  }[type];

  return (
    <div className="rounded-xl bg-navy text-white border border-navy-700/80 shadow-navy overflow-hidden">
      <div className="px-5 py-3 bg-navy-950/80 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-200">
          <Search className="w-4 h-4 text-electric-light" />
          <span>{seoMeta.header}</span>
        </div>
        <Hash className="w-3.5 h-3.5 text-tealbrand-light" />
      </div>
      <div className="p-5 space-y-3.5">
        {/* Search query simulation */}
        <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-navy-950 border border-electric/40">
          <Search className="w-4 h-4 text-electric-light shrink-0" />
          <span className="text-xs sm:text-sm font-mono text-white truncate">{seoMeta.query}</span>
        </div>

        <div className="space-y-2.5">
          {seoMeta.layers.map((layer, idx) => (
            <div
              key={layer.label}
              className="p-3 rounded-lg bg-navy-800/80 border border-white/10 flex items-start gap-3"
            >
              <span className="font-mono text-[11px] font-semibold text-tealbrand-light mt-0.5">
                0{idx + 1}
              </span>
              <div>
                <div className="text-xs font-display font-semibold text-white">{layer.label}</div>
                <div className="text-xs text-slate-300 mt-0.5 leading-relaxed">{layer.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
