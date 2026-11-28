import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  Share2,
  Film,
  Code2,
  Search,
  CheckCircle2,
  ShieldCheck,
  MessageSquare,
  FileCheck,
  Sparkles,
  Layers,
} from "lucide-react";
import HeroVisual from "@/components/visuals/HeroVisual";
import VideoShowcaseGrid from "@/components/sections/VideoShowcaseGrid";
import CTABanner from "@/components/sections/CTABanner";
import { AGENCY, PROCESS_STEPS } from "@/data/business";
import { SERVICE_PILLARS } from "@/data/services";
import { VIDEO_SAMPLES } from "@/data/portfolio";
import { useSEO } from "@/hooks/useSEO";

const PILLAR_ICONS = {
  social: Share2,
  video: Film,
  web: Code2,
  seo: Search,
};

export default function HomePage() {
  useSEO({
    title: "NexaVanta Digital — Your Complete Digital Growth Partner",
    description:
      "From websites and digital solutions to social media management, video editing, and platform-specific SEO, NexaVanta Digital helps businesses and creators grow online.",
    path: "/",
  });

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="bg-navy text-white relative overflow-hidden border-b border-navy-700/80">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
        <div
          className="absolute top-0 right-0 w-[620px] h-[620px] opacity-25 blur-3xl pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(29,111,242,0.5) 0%, transparent 65%)",
          }}
        />

        <div className="container-agency relative py-16 md:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/12 text-xs font-mono text-slate-200">
                <span className="w-2 h-2 rounded-full bg-tealbrand-light" />
                <span>{AGENCY.brandName} · {AGENCY.tagline}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-display font-extrabold text-white leading-[1.08] tracking-tight">
                Your Complete Digital Growth Partner.
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                From websites and digital solutions to social media management, video editing, and platform-specific SEO, NexaVanta Digital helps businesses and creators grow online.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-electric hover:bg-electric-dark text-white font-semibold text-sm sm:text-base px-7 py-3.5 rounded-lg transition-all shadow-accent"
                >
                  Start a Project
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-lg transition-colors"
                >
                  Explore Our Services
                </Link>
              </div>

              {/* Grounded Agency Commitments */}
              <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <div className="font-display font-bold text-white text-base">Clear Quotes</div>
                  <div className="text-slate-400 mt-0.5">Agreed in writing upfront</div>
                </div>
                <div>
                  <div className="font-display font-bold text-white text-base">100% Ownership</div>
                  <div className="text-slate-400 mt-0.5">Code, site &amp; accounts yours</div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <div className="font-display font-bold text-white text-base">Fast Response</div>
                  <div className="text-slate-400 mt-0.5">Typical reply within 24 hours</div>
                </div>
              </div>
            </div>

            {/* Right Bespoke Agency Visual */}
            <div className="lg:col-span-6">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. AGENCY INTRODUCTION */}
      <section className="bg-white border-b border-border/80 py-14 md:py-16">
        <div className="container-agency">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <span className="section-eyebrow">Who We Are</span>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-navy mt-2 leading-tight">
                One coordinated partner across web development, social media, video, and SEO.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                Businesses and creators lose momentum when their website developer, video editor, social media manager, and SEO strategist work in separate silos. Visual consistency slips and deadlines drift.
              </p>
              <p>
                <strong className="text-navy font-semibold">NexaVanta Digital</strong> brings modern web development, multi-platform social media management, retention-focused video editing, and platform-specific SEO together under one roof. Hire us for a single focused project—or bundle multiple services into one unified growth partnership.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED SERVICE CATEGORIES (4 PILLARS) */}
      <section className="section-space">
        <div className="container-agency">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="section-eyebrow">What We Do</span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy mt-2">
                Four specialized pillars built to work together
              </h2>
              <p className="text-slate-600 mt-3 text-base">
                Every service category has dedicated workflows and individual platform pages.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric hover:text-electric-dark shrink-0"
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICE_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id];
              return (
                <div key={pillar.id} className="editorial-card p-7 sm:p-8 flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div className="w-11 h-11 rounded-lg bg-navy text-white flex items-center justify-center group-hover:bg-electric transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        {pillar.eyebrow}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-display font-bold text-navy">
                      <Link to={pillar.path} className="hover:text-electric transition-colors">
                        {pillar.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                      {pillar.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {pillar.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-tealbrand shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-border/70">
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {pillar.subLinks.map((sub) => (
                        <Link
                          key={sub.path}
                          to={sub.path}
                          className="text-xs px-2.5 py-1 rounded-md bg-slate-100 hover:bg-electric/10 text-slate-700 hover:text-electric transition-colors font-medium"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                    <Link
                      to={pillar.path}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-electric transition-colors"
                    >
                      Explore {pillar.shortTitle} <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SELECTED PORTFOLIO WORK (REAL VIDEO EDITING SAMPLES) */}
      <section className="section-space bg-white border-y border-border/80">
        <div className="container-agency">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="section-eyebrow">Selected Work</span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy mt-2">
                Recent video editing &amp; short-form social reels
              </h2>
              <p className="text-slate-600 mt-3 text-base">
                Watch our recent vertical edits formatted for Instagram Reels, TikTok, YouTube Shorts, and Facebook—or visit our full portfolio to see all capabilities.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric hover:text-electric-dark shrink-0"
            >
              Explore Full Portfolio <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <VideoShowcaseGrid samples={VIDEO_SAMPLES} />
        </div>
      </section>

      {/* 5. WHY CHOOSE NEXAVANTA DIGITAL */}
      <section className="section-space">
        <div className="container-agency">
          <div className="max-w-2xl mb-12">
            <span className="section-eyebrow">Why NexaVanta Digital</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy mt-2">
              Modern technology, creative polish, and client-first execution
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Layers,
                title: "All-in-One Digital Expertise",
                text: "From custom React and WordPress websites to social media, video editing, and SEO—combine multiple services with special bundle savings.",
              },
              {
                icon: FileCheck,
                title: "Transparent Written Quotes",
                text: "Every engagement starts with a clear written scope, timeline, and custom pricing tailored to your requirements—no surprise fees.",
              },
              {
                icon: MessageSquare,
                title: "Responsive Communication",
                text: "Direct access via WhatsApp, phone, or email with clear progress reviews and typical replies within 24 hours.",
              },
              {
                icon: ShieldCheck,
                title: "100% Client Ownership",
                text: "Your website code, designs, content, and social accounts stay yours—built to scale smoothly as your business grows.",
              },
            ].map((item) => (
              <div key={item.title} className="editorial-card p-6">
                <div className="w-10 h-10 rounded-lg bg-electric/10 text-electric flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-display font-bold text-navy mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR 5-STEP WORKING PROCESS */}
      <section className="section-space bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
        <div className="container-agency relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="section-eyebrow-dark">How We Work</span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2">
                Five clear stages from discovery to ongoing growth
              </h2>
            </div>
            <Link
              to="/process"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-tealbrand-light hover:text-white shrink-0"
            >
              Read Full Process <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-xl bg-navy-800/85 border border-white/10 p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-tealbrand-light">
                    STEP {step.number}
                  </span>
                  <h3 className="text-lg font-display font-bold text-white mt-2 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MULTI-SERVICE BUNDLE ADVANTAGE */}
      <section className="section-space bg-white border-b border-border/80">
        <div className="container-agency">
          <div className="rounded-2xl bg-slate-50 border border-border p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-electric font-semibold">
                <Sparkles className="w-4 h-4" /> Multi-Service Bundle Offer
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-navy leading-snug">
                Save when you combine multiple digital services into one tailored plan.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {AGENCY.policies.bundleOffer} Tell us which channels and deliverables you want to pair, and we will prepare a unified custom quote.
              </p>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-border lg:pl-8 flex flex-col gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-800 text-white text-sm font-semibold px-5 py-3.5 rounded-lg transition-colors"
              >
                Request Bundle Quote <ArrowRight className="w-4 h-4 text-tealbrand-light" />
              </Link>
              <Link
                to="/book-a-call"
                className="inline-flex items-center justify-center gap-2 border border-border bg-white hover:border-navy text-navy text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
              >
                <Calendar className="w-4 h-4 text-electric" /> Book a Free Call
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <CTABanner />
    </div>
  );
}
