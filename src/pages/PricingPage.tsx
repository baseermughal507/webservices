import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Calendar, SlidersHorizontal, ShieldCheck, Sparkles, Info } from "lucide-react";
import { AGENCY, AGENCY_PACKAGES } from "@/data/business";
import CTABanner from "@/components/sections/CTABanner";
import { useSEO } from "@/hooks/useSEO";

const COMPARISON_FIELDS: { key: keyof (typeof AGENCY_PACKAGES)[number]["comparison"]; label: string }[] = [
  { key: "website", label: "Website Development" },
  { key: "websiteSeo", label: "Website SEO" },
  { key: "youtubeEditing", label: "YouTube Video Editing" },
  { key: "shortForm", label: "Shorts, TikTok & Instagram Reels" },
  { key: "socialManagement", label: "Instagram, Facebook, TikTok & YouTube Management" },
  { key: "platformSeo", label: "Social & Platform SEO" },
  { key: "reporting", label: "Reporting & Strategy" },
  { key: "support", label: "Support & Revisions" },
];

const CUSTOM_QUOTE_FACTORS = [
  {
    title: "Project Scope",
    detail: "Choose a complete Basic, Standard, or Premium plan—or pick only the individual services you need.",
  },
  {
    title: "Number of Platforms",
    detail: "Managing or optimizing 1–2 channels versus coordinating Website, YouTube, TikTok, Instagram, and Facebook.",
  },
  {
    title: "Video & Content Volume",
    detail: "Monthly count of YouTube long-form edits, Shorts/Reels/TikTok clips, thumbnails, carousels, and graphics.",
  },
  {
    title: "Publishing Frequency",
    detail: "Weekly posting cadence, Story updates, and daily comment/community management coverage.",
  },
  {
    title: "Technical Requirements",
    detail: "Custom React or WordPress builds, e-commerce gateways, booking systems, or full site redesigns.",
  },
  {
    title: "Project Timeline",
    detail: "Standard launch schedules versus accelerated deadlines or ongoing monthly growth retainers.",
  },
];

export default function PricingPage() {
  useSEO({
    title: "Pricing — Basic, Standard & Premium Digital Agency Packages",
    description:
      "Compare NexaVanta Digital's Basic, Standard, and Premium packages covering websites, Website SEO, YouTube editing, Shorts, TikTok, Instagram Reels, and Facebook management.",
    path: "/pricing",
  });

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy text-white relative overflow-hidden border-b border-navy-700/80">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
        <div className="container-agency relative py-16 md:py-24">
          <div className="max-w-3xl space-y-5">
            <span className="section-eyebrow-dark">Packages &amp; Pricing</span>
            <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white leading-tight">
              Three flexible plans built to grow your website, videos, and social presence.
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Choose between our <strong className="text-white">Basic</strong>, <strong className="text-white">Standard</strong>, and <strong className="text-white">Premium</strong> packages—combining website development, Website SEO, YouTube editing, Shorts, TikTok, Instagram Reels, and Facebook management—or request a tailored single-service quote.
            </p>
            <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-tealbrand-light">
              <span>• Written quote before work starts</span>
              <span>• Every plan customizable to your needs</span>
              <span>• 100% ownership on completion</span>
            </div>
          </div>
        </div>
      </section>

      {/* 1. BASIC / STANDARD / PREMIUM PACKAGE CARDS */}
      <section className="section-space">
        <div className="container-agency">
          <div className="max-w-2xl mb-12">
            <span className="section-eyebrow">Full-Service Plans</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy mt-2">
              Basic, Standard &amp; Premium Packages
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Each tier scales smoothly across websites, Website SEO, YouTube editing, short-form Reels/TikTok/Shorts, and Instagram &amp; Facebook management.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {AGENCY_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`editorial-card p-7 sm:p-8 flex flex-col justify-between relative ${
                  pkg.featured
                    ? "border-electric ring-2 ring-electric/20 shadow-elevated lg:-translate-y-1"
                    : ""
                }`}
              >
                <div>
                  {/* Header Badges */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`px-2.5 py-1 rounded text-[11px] font-mono font-semibold ${
                        pkg.featured
                          ? "bg-electric text-white"
                          : "bg-electric/10 text-electric"
                      }`}
                    >
                      {pkg.badge}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {pkg.name.toUpperCase()} PLAN
                    </span>
                  </div>

                  {/* Title & Positioning */}
                  <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-navy">
                    {pkg.name}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{pkg.tagline}</p>

                  {/* Pricing Header */}
                  <div className="mt-5 pb-5 border-b border-border">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-display font-extrabold text-navy">
                        {pkg.priceLabel}
                      </span>
                      <span className="text-xs font-mono text-slate-500">USD</span>
                    </div>
                    <div className="text-xs font-mono text-tealbrand mt-1.5">
                      {pkg.priceSubtext} · {pkg.delivery}
                    </div>
                    <div className="text-xs text-slate-500 mt-2">
                      <strong className="text-navy">Best for:</strong> {pkg.bestFor}
                    </div>
                  </div>

                  {/* Categorized Package Deliverables */}
                  <div className="mt-6 space-y-5">
                    {pkg.sections.map((section) => (
                      <div key={section.heading}>
                        <h4 className="font-mono text-[11px] uppercase tracking-wider font-semibold text-electric mb-2.5">
                          {section.heading}
                        </h4>
                        <ul className="space-y-2">
                          {section.items.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                              <CheckCircle2 className="w-4 h-4 text-tealbrand shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Package CTA */}
                <div className="mt-8 pt-5 border-t border-border/70">
                  <Link
                    to={`/contact?service=${encodeURIComponent(pkg.name + " Package")}`}
                    className={`w-full inline-flex items-center justify-center gap-2 text-sm font-semibold px-5 py-3.5 rounded-lg transition-colors ${
                      pkg.featured
                        ? "bg-electric hover:bg-electric-dark text-white shadow-accent"
                        : "bg-navy hover:bg-navy-800 text-white"
                    }`}
                  >
                    Get Quote for {pkg.name} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-slate-500 mt-6 flex items-center gap-2">
            <Info className="w-4 h-4 text-slate-400 shrink-0" />
            <span>
              Want only one individual service (e.g., only Website Development, only Video Editing, or only SEO)? Every deliverable above can also be quoted standalone.
            </span>
          </p>
        </div>
      </section>

      {/* 2. SIDE-BY-SIDE COMPARISON TABLE */}
      <section className="section-space bg-white border-y border-border/80">
        <div className="container-agency">
          <div className="max-w-2xl mb-10">
            <span className="section-eyebrow">Side-by-Side Comparison</span>
            <h2 className="text-3xl font-display font-bold text-navy mt-2">
              Compare Basic, Standard &amp; Premium at a glance
            </h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border bg-white shadow-subtle">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-navy text-white text-xs font-mono uppercase tracking-wider">
                  <th className="py-4 px-5 w-[24%]">Deliverable / Service</th>
                  <th className="py-4 px-5 w-[25%]">Basic · $375</th>
                  <th className="py-4 px-5 w-[26%] bg-electric/90">Standard · $750</th>
                  <th className="py-4 px-5 w-[25%]">Premium · $1,500</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70 text-sm">
                {COMPARISON_FIELDS.map((field) => (
                  <tr key={field.key} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 px-5 font-display font-bold text-navy">{field.label}</td>
                    {AGENCY_PACKAGES.map((pkg) => (
                      <td
                        key={pkg.id}
                        className={`py-4 px-5 text-xs sm:text-sm leading-relaxed ${
                          pkg.featured ? "bg-electric/[0.03] text-navy font-medium" : "text-slate-600"
                        }`}
                      >
                        {pkg.comparison[field.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. WHAT DETERMINES YOUR CUSTOM QUOTE */}
      <section className="section-space">
        <div className="container-agency">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <span className="section-eyebrow inline-flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5" /> Flexible Custom Quotes
              </span>
              <h2 className="text-3xl font-display font-bold text-navy leading-tight">
                How we calculate your exact quote
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Whether you select Basic, Standard, Premium, or build a custom mix of services, your written quote reflects your exact requirements—with bundle savings when combining services.
              </p>

              <div className="p-5 rounded-xl bg-navy text-white space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono text-tealbrand-light uppercase tracking-wider font-semibold">
                  <Sparkles className="w-4 h-4" /> Multi-Service Savings
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {AGENCY.policies.bundleOffer}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-electric hover:bg-electric-dark text-white text-sm font-semibold px-6 py-3.5 rounded-lg transition-colors shadow-accent"
                >
                  Request Your Quote <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/book-a-call"
                  className="inline-flex items-center gap-2 border border-border hover:border-navy text-navy text-sm font-semibold px-5 py-3.5 rounded-lg transition-colors"
                >
                  <Calendar className="w-4 h-4 text-electric" /> Book a Free Call
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CUSTOM_QUOTE_FACTORS.map((factor, idx) => (
                <div key={factor.title} className="p-5 rounded-xl bg-white border border-border shadow-subtle">
                  <span className="font-mono text-xs font-bold text-electric">0{idx + 1}</span>
                  <h3 className="font-display font-bold text-navy text-base mt-1 mb-1.5">
                    {factor.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{factor.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Commercial Policies */}
          <div className="mt-12 rounded-xl bg-white border border-border p-7 sm:p-9 grid grid-cols-1 md:grid-cols-3 gap-7 shadow-subtle">
            <div>
              <ShieldCheck className="w-5 h-5 text-electric mb-3" />
              <h3 className="font-display font-bold text-navy text-base mb-1.5">Clear Milestones</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {AGENCY.policies.paymentStructure}
              </p>
            </div>
            <div>
              <ShieldCheck className="w-5 h-5 text-tealbrand mb-3" />
              <h3 className="font-display font-bold text-navy text-base mb-1.5">Full Ownership</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {AGENCY.policies.ownership}
              </p>
            </div>
            <div>
              <ShieldCheck className="w-5 h-5 text-navy mb-3" />
              <h3 className="font-display font-bold text-navy text-base mb-1.5">NDA Available</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {AGENCY.policies.nda}
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Not sure whether Basic, Standard, or Premium fits best?"
        description="Tell us about your website, video editing, social media, and SEO goals—we reply within 24 hours with a tailored recommendation and written quote."
      />
    </div>
  );
}
