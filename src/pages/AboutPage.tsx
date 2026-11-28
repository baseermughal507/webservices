import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  MessageSquare,
  Gauge,
  Compass,
  Layers,
  Lock,
  Code2,
  Share2,
  Film,
  Search,
} from "lucide-react";
import { AGENCY } from "@/data/business";
import CTABanner from "@/components/sections/CTABanner";
import { useSEO } from "@/hooks/useSEO";

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: "Built for Reliability & Scale",
    detail:
      "We engineer websites, web applications, and content systems cleanly so they stay fast, maintainable, and ready to grow alongside your business.",
  },
  {
    icon: MessageSquare,
    title: "Clear, Client-Focused Communication",
    detail:
      "You never have to decode technical jargon. We listen carefully, share clear progress previews, and respond promptly via WhatsApp, email, or phone.",
  },
  {
    icon: Gauge,
    title: "Attention to Craft & Performance",
    detail:
      "We verify responsive layouts, page loading speed, video safe zones, captions, and SEO structure systematically before anything launches.",
  },
  {
    icon: Compass,
    title: "Honest Recommendations",
    detail:
      "We recommend the right technology and marketing strategy for your actual goals and budget—never overselling features or promising guaranteed rankings.",
  },
];

const DISCIPLINES = [
  {
    icon: Code2,
    title: "Web Engineering",
    detail: "Modern React, Vite, Tailwind CSS, shadcn/ui, and WordPress/WooCommerce builds tuned for speed and mobile usability.",
  },
  {
    icon: Share2,
    title: "Social Channel Operations",
    detail: "Structured calendars, consistent publishing, and community engagement across YouTube, TikTok, Instagram, and Facebook.",
  },
  {
    icon: Film,
    title: "Creative Video & Copy",
    detail: "Long-form YouTube editing, vertical Reels/TikTok/Shorts edits, thumbnails, graphics, and plain-language copywriting.",
  },
  {
    icon: Search,
    title: "Platform-Specific SEO",
    detail: "Separate, tailored discoverability strategies for Google search, YouTube, Instagram, and TikTok.",
  },
];

export default function AboutPage() {
  useSEO({
    title: "About NexaVanta Digital — Our Approach, Philosophy & Standards",
    description:
      "Learn about NexaVanta Digital: a full-service digital agency helping businesses and creators establish, manage, optimize, and grow their digital presence.",
    path: "/about",
  });

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy text-white relative overflow-hidden border-b border-navy-700/80">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
        <div className="container-agency relative py-16 md:py-24">
          <div className="max-w-3xl space-y-5">
            <span className="section-eyebrow-dark">About {AGENCY.brandName}</span>
            <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white leading-tight">
              Your vision. Our digital expertise.
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              NexaVanta Digital is a full-service digital agency built to help businesses and creators establish a credible online presence, produce engaging video and visual content, and improve discoverability across websites and major social platforms.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { value: "4 Pillars", label: "Web, Social, Video & SEO" },
              { value: "5 Platforms", label: "Web, YouTube, TikTok, IG & FB" },
              { value: "100%", label: "Client ownership on completion" },
              { value: "< 24h", label: "Typical inquiry response time" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl bg-navy-800/85 border border-white/10 p-5">
                <div className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-300 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Are + Mission & Vision */}
      <section className="section-space">
        <div className="container-agency grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <span className="section-eyebrow">Who We Are</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy leading-tight">
              One cohesive agency bringing modern technology and creative growth together
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Growing online today takes more than launching a single webpage or posting occasionally on social media. Your website, your video content, your social channels, and your search visibility all reinforce one another.
            </p>
            <p className="text-slate-600 leading-relaxed">
              At <strong className="text-navy">NexaVanta Digital</strong>, we unite modern web development (custom React/Vite builds, WordPress websites, e-commerce stores, and custom web apps) with social media management, video editing, content creation, and platform-specific SEO. Whether you hire us for one focused deliverable or combine multiple services, you get one accountable partner dedicated to clear execution.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="editorial-card p-6">
              <div className="font-mono text-xs uppercase tracking-wider text-electric font-semibold mb-2">
                Our Mission
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                Help businesses and creators build fast, trustworthy websites, maintain consistent high-quality social channels, and strengthen genuine search discoverability through transparent communication and dependable craftsmanship.
              </p>
            </div>
            <div className="editorial-card p-6">
              <div className="font-mono text-xs uppercase tracking-wider text-tealbrand font-semibold mb-2">
                Our Vision
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                Be the long-term digital partner growing brands rely on across every channel—combining clean engineering, engaging creative production, and honest digital strategy under one unified roof.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Philosophy & Commitment to Quality */}
      <section className="section-space bg-white border-y border-border/80">
        <div className="container-agency">
          <div className="max-w-2xl mb-12">
            <span className="section-eyebrow">Service Philosophy</span>
            <h2 className="text-3xl font-display font-bold text-navy mt-2">
              Our commitment to quality on every engagement
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="editorial-card p-6">
                <div className="w-10 h-10 rounded-lg bg-electric/10 text-electric flex items-center justify-center mb-4">
                  <p.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-display font-bold text-navy mb-2">{p.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Multidisciplinary Capabilities */}
      <section className="section-space">
        <div className="container-agency">
          <div className="max-w-2xl mb-12">
            <span className="section-eyebrow">Our Digital Agency Approach</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy mt-2">
              Four disciplines aligned around one strategy
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DISCIPLINES.map((d) => (
              <div key={d.title} className="editorial-card p-7 flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-navy text-white flex items-center justify-center shrink-0">
                  <d.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-display font-bold text-navy mb-1.5">{d.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{d.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Communication & Why Choose Us */}
      <section className="section-space bg-white border-t border-border/80">
        <div className="container-agency">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="section-eyebrow">Communication &amp; Trust</span>
              <h2 className="text-3xl font-display font-bold text-navy">
                How we collaborate with clients
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                From your first message to launch day and beyond, we prioritize clear expectations, practical updates, and direct responsiveness via WhatsApp, phone, email, or scheduled calls.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/process"
                  className="inline-flex items-center gap-2 bg-navy hover:bg-navy-800 text-white text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
                >
                  Explore Our Process <ArrowRight className="w-4 h-4 text-tealbrand-light" />
                </Link>
                <Link
                  to="/book-a-call"
                  className="inline-flex items-center gap-2 border border-border hover:border-navy text-navy text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
                >
                  <Calendar className="w-4 h-4 text-electric" /> Book a Free Call
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Layers,
                  title: "Flexible Single or Bundled Scope",
                  text: "Start with one project or bundle multiple services together with special multi-service savings.",
                },
                {
                  icon: Lock,
                  title: "Confidentiality Respected",
                  text: "We gladly sign an NDA before you share business details, strategies, or internal workflows.",
                },
                {
                  icon: CheckCircle2,
                  title: "Written Scope Before Starting",
                  text: "Clear deliverables, timelines, and pricing agreed in writing before work begins.",
                },
                {
                  icon: ShieldCheck,
                  title: "100% Ownership & Support",
                  text: "Full ownership transfers upon final payment, with ongoing support and care options available.",
                },
              ].map((card) => (
                <div key={card.title} className="p-5 rounded-xl bg-slate-50 border border-border">
                  <card.icon className="w-5 h-5 text-electric mb-3" />
                  <h3 className="text-sm font-display font-bold text-navy mb-1.5">{card.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
