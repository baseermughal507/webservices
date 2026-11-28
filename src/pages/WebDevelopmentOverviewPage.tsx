import { Link } from "react-router-dom";
import {
  ArrowRight,
  Globe,
  ShoppingCart,
  Database,
  RefreshCw,
  Wrench,
  Gauge,
  Plug,
  Code2,
  CheckCircle2,
} from "lucide-react";
import { ServiceCategoryVisual } from "@/components/visuals/ServiceVisuals";
import { AGENCY_PACKAGES } from "@/data/business";
import CTABanner from "@/components/sections/CTABanner";
import { useSEO } from "@/hooks/useSEO";

const WEB_TRACKS = [
  {
    icon: Globe,
    title: "Business Websites",
    path: "/web-development/business-websites",
    summary:
      "Fast, mobile-first company websites and landing pages engineered with React/Vite or WordPress CMS to clarify what you offer and convert visitors into inquiries.",
    bullets: ["Custom React/Vite or WordPress CMS", "Contact forms, WhatsApp & analytics", "Delivery in 1–6 weeks"],
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Websites",
    path: "/web-development/ecommerce",
    summary:
      "Online stores built for smooth browsing, mobile checkout, secure payment gateways, and simple product and order management.",
    bullets: ["Catalogs, cart & mobile checkout", "WooCommerce or custom store builds", "Admin order & inventory dashboard"],
  },
  {
    icon: Database,
    title: "Custom Software & Web Apps",
    path: "/web-development/custom-software",
    summary:
      "Tailored booking systems, customer portals, dashboards, and business management tools built around your actual workflows.",
    bullets: ["Booking & listing portals", "Role-based staff & client logins", "APIs, databases & milestone previews"],
  },
  {
    icon: RefreshCw,
    title: "Website Redesign & Upgrades",
    path: "/web-development/website-redesign",
    summary:
      "Upgrade slow, dated, or hard-to-maintain websites step by step without disrupting active operations or losing existing content.",
    bullets: ["Technical & speed audit", "Staged zero-disruption rebuilds", "Safe content & URL migration"],
  },
];

const ADDITIONAL_SOLUTIONS = [
  {
    icon: Wrench,
    title: "Website Maintenance & Support",
    detail: "Ongoing updates, security checks, backups, speed monitoring, and content changes so your site stays dependable.",
  },
  {
    icon: Gauge,
    title: "Speed Optimization",
    detail: "Diagnose what slows your site down and implement measured loading and responsiveness improvements.",
  },
  {
    icon: Plug,
    title: "Business Integrations",
    detail: "Connect your website or web app with payment gateways, forms, booking calendars, email, and business tools.",
  },
  {
    icon: Code2,
    title: "Modern Frontend & WordPress Stack",
    detail: "Built with React, Vite, TypeScript, Tailwind CSS, shadcn/ui, or full WordPress/WooCommerce depending on your goals.",
  },
];

export default function WebDevelopmentOverviewPage() {
  useSEO({
    title: "Web Development & Digital Solutions — Websites, E-Commerce & Custom Software",
    description:
      "Custom business websites, WordPress sites, e-commerce stores, booking systems, portals, dashboards, website redesigns, and maintenance by NexaVanta Digital.",
    path: "/web-development",
  });

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy text-white relative overflow-hidden border-b border-navy-700/80">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
        <div className="container-agency relative py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="section-eyebrow-dark">03 · Web Development &amp; Digital Solutions</span>
              <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white leading-tight">
                Websites, online stores, and custom web solutions built to perform and scale.
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                From modern React &amp; WordPress business websites and online stores to booking systems, customer portals, and dashboards—we deliver fast, responsive, SEO-ready digital platforms with full client ownership.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/contact?service=Business+Website"
                  className="inline-flex items-center gap-2 bg-electric hover:bg-electric-dark text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-all shadow-accent"
                >
                  Request a Written Quote <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors"
                >
                  Explore Project Scopes
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <ServiceCategoryVisual type="web-business" />
            </div>
          </div>
        </div>
      </section>

      {/* Four Dedicated Web & Software Service Pages */}
      <section className="section-space">
        <div className="container-agency">
          <div className="max-w-2xl mb-12">
            <span className="section-eyebrow">Core Engineering Services</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy mt-2">
              Dedicated solutions for every stage of growth
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WEB_TRACKS.map((track) => (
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

      {/* Supporting Services */}
      <section className="section-space bg-white border-y border-border/80">
        <div className="container-agency">
          <div className="max-w-2xl mb-12">
            <span className="section-eyebrow">Supporting Technical Services</span>
            <h2 className="text-3xl font-display font-bold text-navy mt-2">
              Performance, integrations &amp; ongoing care
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ADDITIONAL_SOLUTIONS.map((item) => (
              <div key={item.title} className="editorial-card p-6">
                <div className="w-10 h-10 rounded-lg bg-electric/10 text-electric flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-display font-bold text-navy mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scope Tiers Snapshot */}
      <section className="section-space">
        <div className="container-agency">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="section-eyebrow">Project Scopes</span>
              <h2 className="text-3xl font-display font-bold text-navy mt-2">
                Clear scope levels quoted transparently in writing
              </h2>
            </div>
            <Link to="/pricing" className="text-sm font-semibold text-electric hover:text-electric-dark inline-flex items-center gap-1 shrink-0">
              View Pricing Details <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {AGENCY_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`editorial-card p-7 flex flex-col justify-between ${
                  pkg.featured ? "border-electric ring-1 ring-electric/20" : ""
                }`}
              >
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded bg-electric/10 text-electric text-[11px] font-mono font-semibold mb-3">
                    {pkg.badge}
                  </span>
                  <h3 className="text-xl font-display font-bold text-navy">{pkg.name} Plan</h3>
                  <p className="text-xs text-slate-500 mt-1">{pkg.comparison.website}</p>
                  <div className="mt-4 pb-4 border-b border-border/70 flex items-baseline justify-between gap-2">
                    <span className="text-2xl font-display font-extrabold text-navy">{pkg.priceLabel}</span>
                    <span className="text-xs font-mono font-semibold text-tealbrand">{pkg.delivery}</span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {pkg.sections[0].items.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-tealbrand shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  to={`/contact?service=${encodeURIComponent(pkg.name + " Package")}`}
                  className="mt-6 inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-800 text-white text-xs font-semibold px-4 py-3 rounded-lg transition-colors"
                >
                  Request {pkg.name} Quote <ArrowRight className="w-3.5 h-3.5 text-tealbrand-light" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Have a website, online store, or custom software idea?"
        description="Tell us what you need in plain language and we will prepare a clear, tailored written proposal."
        primaryTo="/contact?service=Business+Website"
      />
    </div>
  );
}
