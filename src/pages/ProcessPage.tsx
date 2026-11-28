import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Calendar, ShieldCheck, MessageSquare, FileText } from "lucide-react";
import { PROCESS_STEPS, AGENCY } from "@/data/business";
import CTABanner from "@/components/sections/CTABanner";
import { useSEO } from "@/hooks/useSEO";

export default function ProcessPage() {
  useSEO({
    title: "Our Process — 5 Clear Steps from Discovery to Digital Growth",
    description:
      "Discover how NexaVanta Digital runs every engagement in 5 transparent stages: Discovery, Strategy, Execution, Review, and Delivery & Growth.",
    path: "/process",
  });

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy text-white relative overflow-hidden border-b border-navy-700/80">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
        <div className="container-agency relative py-16 md:py-24">
          <div className="max-w-3xl space-y-5">
            <span className="section-eyebrow-dark">How We Work</span>
            <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white leading-tight">
              A predictable five-step process built for clarity at every stage.
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Whether we are building a custom web application, managing four social media channels, editing weekly videos, or running platform-specific SEO, you always know what is happening, what comes next, and what it costs.
            </p>
          </div>
        </div>
      </section>

      {/* 5-Step Process Timeline */}
      <section className="section-space">
        <div className="container-agency max-w-5xl space-y-6">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="editorial-card p-7 sm:p-9 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
            >
              <div className="md:col-span-4 space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-navy text-white font-mono text-xs font-bold">
                  STEP {step.number}
                </div>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-navy pt-1">
                  {step.title}
                </h2>
                <p className="text-xs font-medium text-electric">{step.subtitle}</p>
              </div>

              <div className="md:col-span-8 space-y-4 md:border-l md:border-border/80 md:pl-8">
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {step.description}
                </p>
                <div className="pt-1 space-y-2">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                    Key Milestones &amp; Deliverables
                  </div>
                  <ul className="space-y-2">
                    {step.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-tealbrand shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Commercial & Collaboration Terms */}
      <section className="section-space bg-white border-y border-border/80">
        <div className="container-agency">
          <div className="max-w-2xl mb-10">
            <span className="section-eyebrow">Working Agreements</span>
            <h2 className="text-3xl font-display font-bold text-navy mt-2">
              Fair payment terms &amp; transparent collaboration
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="editorial-card p-6">
              <FileText className="w-5 h-5 text-electric mb-3" />
              <h3 className="text-lg font-display font-bold text-navy mb-2">Milestone Payments</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {AGENCY.policies.paymentStructure}
              </p>
            </div>
            <div className="editorial-card p-6">
              <MessageSquare className="w-5 h-5 text-tealbrand mb-3" />
              <h3 className="text-lg font-display font-bold text-navy mb-2">Regular Progress Previews</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Web projects include interactive staging previews before launch. Social media, video editing, and SEO engagements include structured pre-publish approvals and transparent reporting.
              </p>
            </div>
            <div className="editorial-card p-6">
              <ShieldCheck className="w-5 h-5 text-navy mb-3" />
              <h3 className="text-lg font-display font-bold text-navy mb-2">Full Ownership &amp; NDA</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {AGENCY.policies.ownership} {AGENCY.policies.nda}
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/book-a-call"
              className="inline-flex items-center gap-2 bg-electric hover:bg-electric-dark text-white text-sm font-semibold px-6 py-3.5 rounded-lg transition-colors shadow-accent"
            >
              <Calendar className="w-4 h-4" /> Start Step 1: Book Free 30-Min Call
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 border border-border hover:border-navy text-navy text-sm font-semibold px-6 py-3.5 rounded-lg transition-colors"
            >
              View Pricing <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
