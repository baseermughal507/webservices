import { Globe, Film, Share2, Search, CheckCircle2, Play, Calendar, Layers } from "lucide-react";

/**
 * Bespoke architectural composition representing all four NexaVanta Digital pillars:
 * Web interfaces, creative video editing, multi-platform social publishing, and search structure.
 * Contains zero fabricated client metrics or fake analytics charts.
 */
export default function HeroVisual() {
  return (
    <div className="relative w-full max-w-[580px] mx-auto lg:ml-auto select-none">
      {/* Subtle ambient depth */}
      <div
        className="absolute -inset-6 rounded-3xl opacity-40 blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 25% 25%, rgba(29,111,242,0.35), transparent 60%), radial-gradient(circle at 80% 75%, rgba(20,184,166,0.28), transparent 55%)",
        }}
      />

      <div className="relative grid grid-cols-12 gap-3.5">
        {/* 1. Web Engineering Browser Interface Frame (Top, spanning 12 cols) */}
        <div className="col-span-12 rounded-xl bg-navy-800/95 border border-white/12 shadow-navy overflow-hidden">
          {/* Browser chrome */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-navy-950/70 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-500/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-500/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-500/60" />
            </div>
            <div className="flex items-center gap-2 px-3 py-0.5 rounded bg-white/5 border border-white/10 text-[11px] font-mono text-slate-300">
              <Globe className="w-3 h-3 text-tealbrand-light" />
              <span>web-platform · production</span>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-tealbrand-light">
              HTTPS · Fast
            </span>
          </div>

          {/* Interface Wireframe Body */}
          <div className="p-4 sm:p-5 grid grid-cols-12 gap-4 items-center">
            <div className="col-span-7 space-y-2.5">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-electric/20 border border-electric/30 text-[10px] font-mono text-blue-200 uppercase tracking-wider">
                <Layers className="w-3 h-3" /> Web &amp; Software Architecture
              </div>
              <div className="text-sm sm:text-base font-display font-bold text-white leading-snug">
                Websites, Stores &amp; Custom Portals
              </div>
              <div className="space-y-1.5 pt-1">
                {["Responsive desktop & mobile UI", "Payments, booking & CMS ready", "Clean code & 100% ownership"].map(
                  (line) => (
                    <div key={line} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-tealbrand-light shrink-0" />
                      <span>{line}</span>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Mini responsive device preview */}
            <div className="col-span-5 flex items-end justify-end gap-2">
              <div className="w-full rounded-lg bg-navy-900/90 border border-white/10 p-2.5 space-y-2">
                <div className="h-2 w-14 rounded bg-electric/70" />
                <div className="h-1.5 w-full rounded bg-white/15" />
                <div className="h-1.5 w-4/5 rounded bg-white/10" />
                <div className="grid grid-cols-2 gap-1.5 pt-1">
                  <div className="h-9 rounded bg-white/5 border border-white/10" />
                  <div className="h-9 rounded bg-tealbrand/15 border border-tealbrand/30" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Video Editing Timeline Card (Bottom Left, 7 cols) */}
        <div className="col-span-12 sm:col-span-7 rounded-xl bg-navy-800/95 border border-white/12 p-4 shadow-navy flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-electric/20 border border-electric/30 flex items-center justify-center">
                <Film className="w-3.5 h-3.5 text-blue-300" />
              </div>
              <div>
                <div className="text-xs font-display font-semibold text-white">Video Production</div>
                <div className="text-[10px] font-mono text-slate-400">16:9 YouTube · 9:16 Reels/TikTok</div>
              </div>
            </div>
            <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
              <Play className="w-3 h-3 text-white fill-white ml-0.5" />
            </div>
          </div>

          {/* NLE Multi-track timeline */}
          <div className="space-y-1.5 font-mono text-[10px]">
            <div className="flex items-center gap-2">
              <span className="w-7 text-slate-400">V2</span>
              <div className="flex-1 h-5 rounded bg-navy-950/80 border border-white/8 p-0.5 flex gap-1">
                <div className="w-1/3 h-full rounded-sm bg-electric/70 flex items-center px-1.5 text-[9px] text-white truncate">
                  Hook + B-Roll
                </div>
                <div className="w-1/2 h-full rounded-sm bg-electric/45 border border-electric/50 flex items-center px-1.5 text-[9px] text-blue-100 truncate">
                  Motion Callouts
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-7 text-slate-400">TXT</span>
              <div className="flex-1 h-5 rounded bg-navy-950/80 border border-white/8 p-0.5 flex gap-1">
                <div className="w-1/4 h-full rounded-sm bg-tealbrand/70" />
                <div className="w-2/5 h-full rounded-sm bg-tealbrand/55 flex items-center px-1.5 text-[9px] text-white truncate">
                  Proofread Captions
                </div>
                <div className="w-1/4 h-full rounded-sm bg-tealbrand/40" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-7 text-slate-400">AUD</span>
              <div className="flex-1 h-4 rounded bg-navy-950/80 border border-white/8 px-1.5 flex items-center gap-0.5 overflow-hidden">
                {[35, 60, 45, 80, 50, 70, 40, 85, 55, 65, 35, 75, 50, 60, 40, 70, 55, 45].map((h, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-full bg-slate-400/55"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. Social Media & Multi-Platform SEO Stack (Bottom Right, 5 cols) */}
        <div className="col-span-12 sm:col-span-5 flex flex-col gap-3.5">
          {/* Social Media Queue */}
          <div className="rounded-xl bg-navy-800/95 border border-white/12 p-3.5 shadow-navy">
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-1.5 text-xs font-display font-semibold text-white">
                <Share2 className="w-3.5 h-3.5 text-tealbrand-light" />
                <span>Social Channels</span>
              </div>
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-[11px]">
              {[
                { name: "YouTube", tag: "Scheduled" },
                { name: "TikTok", tag: "In Review" },
                { name: "Instagram", tag: "Planned" },
                { name: "Facebook", tag: "Active" },
              ].map((ch) => (
                <div
                  key={ch.name}
                  className="px-2 py-1.5 rounded bg-navy-950/75 border border-white/8 flex flex-col"
                >
                  <span className="font-medium text-white text-[11px]">{ch.name}</span>
                  <span className="text-[9px] font-mono text-tealbrand-light">{ch.tag}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Multi-Platform SEO Readiness */}
          <div className="rounded-xl bg-navy-800/95 border border-white/12 p-3.5 shadow-navy">
            <div className="flex items-center gap-1.5 text-xs font-display font-semibold text-white mb-2">
              <Search className="w-3.5 h-3.5 text-electric-light" />
              <span>Platform SEO</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["Website SEO", "YouTube", "Instagram", "TikTok"].map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded bg-electric/15 border border-electric/30 text-[10px] font-mono text-blue-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
