import { Link } from "react-router-dom";
import {
  ArrowRight,
  Film,
  Smartphone,
  PenTool,
  CheckCircle2,
  Captions,
  Image as ImageIcon,
  FileText,
  Sparkles,
} from "lucide-react";
import { ServiceCategoryVisual } from "@/components/visuals/ServiceVisuals";
import VideoShowcaseGrid from "@/components/sections/VideoShowcaseGrid";
import { DEMONSTRATION_SHOWCASE, VIDEO_SAMPLES } from "@/data/portfolio";
import CTABanner from "@/components/sections/CTABanner";
import { useSEO } from "@/hooks/useSEO";

const VIDEO_TRACKS = [
  {
    icon: Film,
    title: "YouTube Video Editing",
    path: "/video-editing/youtube",
    summary:
      "Long-form YouTube editing with structured narrative pacing, clean audio, B-roll cutaways, motion callouts, chapters, and custom thumbnail design.",
    bullets: ["16:9 long-form & podcast edits", "YouTube Shorts extraction", "Custom thumbnail packaging"],
  },
  {
    icon: Smartphone,
    title: "Short-Form Video Editing",
    path: "/video-editing/short-form",
    summary:
      "9:16 vertical editing built for TikTok, Instagram Reels, YouTube Shorts, and Facebook Video—complete with opening hooks and proofread safe-zone captions.",
    bullets: ["TikTok, Reels & Shorts ready", "Human-checked captions/subtitles", "Watermark-free batch exports"],
  },
  {
    icon: PenTool,
    title: "Social Media Content & Copy",
    path: "/video-editing/social-media",
    summary:
      "Cohesive creative production covering promotional videos, branded social graphics, carousels, thumbnails, website copywriting, and blog articles.",
    bullets: ["Promotional videos & graphics", "Website copywriting & blogs", "Unified brand visual system"],
  },
];

const ALL_DELIVERABLES = [
  { icon: Film, label: "YouTube Video Editing & YouTube Shorts" },
  { icon: Smartphone, label: "TikTok, Instagram Reels & Facebook Video" },
  { icon: Sparkles, label: "Promotional & Product Explainer Videos" },
  { icon: Captions, label: "Video Captions & SRT Subtitles" },
  { icon: ImageIcon, label: "Thumbnails & Social Media Graphics" },
  { icon: FileText, label: "Content Writing, Website Copy & Blogs" },
];

export default function VideoEditingOverviewPage() {
  useSEO({
    title: "Video Editing & Content Creation — YouTube, Shorts, Reels & TikTok",
    description:
      "Professional video editing, short-form Reels/TikTok/Shorts production, thumbnails, captions, social graphics, and website copywriting by NexaVanta Digital.",
    path: "/video-editing",
  });

  const videoDemos = DEMONSTRATION_SHOWCASE.filter(
    (d) => d.category === "Video Editing" || d.category === "Creative Work"
  );

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy text-white relative overflow-hidden border-b border-navy-700/80">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
        <div className="container-agency relative py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="section-eyebrow-dark">02 · Video Editing &amp; Content Creation</span>
              <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white leading-tight">
                Polished video editing and brand content built for modern attention spans.
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                From long-form YouTube episodes and vertical TikTok/Reels edits to thumbnails, captions, social graphics, and website copywriting, we transform raw ideas and clips into crisp, publish-ready assets.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/contact?service=Video+Editing"
                  className="inline-flex items-center gap-2 bg-electric hover:bg-electric-dark text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-all shadow-accent"
                >
                  Request Editing Quote <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/portfolio?category=Video+Editing"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors"
                >
                  View Production Showcases
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <ServiceCategoryVisual type="video-youtube" />
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Video & Content Subpages */}
      <section className="section-space">
        <div className="container-agency">
          <div className="max-w-2xl mb-12">
            <span className="section-eyebrow">Creative Services</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy mt-2">
              Choose the production format your brand needs
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {VIDEO_TRACKS.map((track) => (
              <div key={track.path} className="editorial-card p-7 flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 rounded-lg bg-navy text-white flex items-center justify-center mb-5">
                    <track.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-navy mb-2.5">{track.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{track.summary}</p>
                  <ul className="space-y-2 mb-6">
                    {track.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-tealbrand shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  to={track.path}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric hover:text-electric-dark pt-4 border-t border-border/70"
                >
                  Explore {track.title} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Scope Matrix */}
      <section className="section-space bg-white border-y border-border/80">
        <div className="container-agency">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="section-eyebrow">Full Creative Scope</span>
              <h2 className="text-3xl font-display font-bold text-navy">
                Video, graphics, and copywriting aligned under one roof
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Our editing team works with professional tools including Adobe Premiere Pro, CapCut, and modern post-production workflows to keep every video crisp, legible, and aligned with your brand identity.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ALL_DELIVERABLES.map((item) => (
                <div key={item.label} className="p-4 rounded-xl bg-slate-50 border border-border flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-electric/10 text-electric flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-semibold text-navy">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Real Video Editing Samples (Lazy-Loaded for Instant Page Speed) */}
      <section className="section-space">
        <div className="container-agency">
          <div className="max-w-2xl mb-10">
            <span className="section-eyebrow">Editing Portfolio</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy mt-2">
              Real video editing samples
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Continuous muted previews that stream automatically when scrolled into view so pages stay fast.
            </p>
          </div>

          <VideoShowcaseGrid samples={VIDEO_SAMPLES} />
        </div>
      </section>

      {/* Transparently Labeled Demonstration Showcases */}
      <section className="section-space bg-white border-t border-border/80">
        <div className="container-agency">
          <div className="max-w-2xl mb-10">
            <span className="section-eyebrow">Production Workflow Examples</span>
            <h2 className="text-3xl font-display font-bold text-navy mt-2">
              Demonstration frameworks &amp; creative standards
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Rather than displaying fabricated client campaigns, these clearly labeled demonstration frameworks show the exact editing standards and formatting deliverables you receive.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {videoDemos.map((demo) => (
              <div key={demo.id} className="editorial-card overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="relative h-40 bg-navy overflow-hidden">
                    <img src={demo.image} alt={demo.title} loading="lazy" className="w-full h-full object-cover opacity-40" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent p-4 flex flex-col justify-between">
                      <span className="self-start px-2.5 py-0.5 rounded bg-electric/25 border border-electric/40 text-[10px] font-mono uppercase tracking-wider text-blue-100">
                        Demonstration Showcase
                      </span>
                      <span className="text-xs font-mono text-tealbrand-light">{demo.platform}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-display font-bold text-navy mb-2">{demo.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">{demo.summary}</p>
                    <ul className="space-y-1.5">
                      {demo.whatItDemonstrates.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-tealbrand shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="px-6 pb-5 flex flex-wrap gap-1.5">
                  {demo.formatSpecs.map((spec) => (
                    <span key={spec} className="px-2 py-0.5 rounded bg-slate-100 text-[11px] font-mono text-slate-700">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to hand off video editing and content production?"
        description="Send us your raw footage requirements or monthly content volume and we will prepare a clear custom quote."
        primaryTo="/contact?service=Video+Editing"
      />
    </div>
  );
}
