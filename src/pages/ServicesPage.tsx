import { Link } from "react-router-dom";
import { ArrowRight, Share2, Film, Code2, Search, CheckCircle2, Layers } from "lucide-react";
import { SERVICE_PILLARS } from "@/data/services";
import CTABanner from "@/components/sections/CTABanner";
import { useSEO } from "@/hooks/useSEO";

const ICONS = {
  social: Share2,
  video: Film,
  web: Code2,
  seo: Search,
};

export default function ServicesPage() {
  useSEO({
    title: "Services — Web Development, Social Media, Video Editing & SEO",
    description:
      "Explore NexaVanta Digital's four core service pillars: Social Media Management, Video Editing & Content Creation, Web Development & Digital Solutions, and Platform-Specific SEO.",
    path: "/services",
  });

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy text-white relative overflow-hidden border-b border-navy-700/80">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
        <div className="container-agency relative py-16 md:py-24">
          <div className="max-w-3xl space-y-5">
            <span className="section-eyebrow-dark">Full-Service Digital Agency</span>
            <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white leading-tight">
              Digital services engineered to build, manage, and grow your brand online.
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Engage NexaVanta Digital for a single specialized discipline or combine web development, social media management, video editing, and SEO into a cohesive growth partnership.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-electric hover:bg-electric-dark text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-all shadow-accent"
              >
                Start a Project <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors"
              >
                View Pricing &amp; Quotes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Four Major Service Categories */}
      <section className="section-space">
        <div className="container-agency space-y-8">
          {SERVICE_PILLARS.map((pillar) => {
            const Icon = ICONS[pillar.id];
            return (
              <div
                key={pillar.id}
                className="editorial-card p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-lg bg-navy text-white flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs uppercase tracking-wider text-electric font-semibold">
                      {pillar.eyebrow}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-display font-bold text-navy">
                    {pillar.title}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                  <div className="pt-2">
                    <Link
                      to={pillar.path}
                      className="inline-flex items-center gap-2 bg-navy hover:bg-navy-800 text-white text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
                    >
                      Explore {pillar.shortTitle} <ArrowRight className="w-4 h-4 text-tealbrand-light" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:border-l lg:border-border/80 lg:pl-8">
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3.5">
                      Key Capabilities
                    </h3>
                    <ul className="space-y-2.5">
                      {pillar.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-tealbrand shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3.5">
                      Dedicated Service Pages
                    </h3>
                    <div className="space-y-2">
                      {pillar.subLinks.map((sub) => (
                        <Link
                          key={sub.path}
                          to={sub.path}
                          className="flex items-center justify-between p-3 rounded-lg bg-slate-50 hover:bg-electric/[0.06] border border-border/70 hover:border-electric/30 text-sm font-medium text-navy hover:text-electric transition-colors"
                        >
                          <span>{sub.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Multi-Service Bundling Callout */}
      <section className="pb-8">
        <div className="container-agency">
          <div className="rounded-xl bg-white border border-border p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-subtle">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-11 h-11 rounded-lg bg-electric/10 text-electric flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-navy">
                  Need multiple services working together?
                </h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Combine a business website or e-commerce store with ongoing social media management, video editing, and multi-platform SEO. Use our multi-service project form to select every channel and deliverable you need in one unified quote.
                </p>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-electric hover:bg-electric-dark text-white text-sm font-semibold px-6 py-3.5 rounded-lg transition-colors shrink-0"
            >
              Build Your Custom Scope <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
