import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Info,
  ExternalLink,
  AlertCircle,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SubServiceConfig, SERVICE_PILLARS } from "@/data/services";
import { VERIFIED_PROJECTS, VIDEO_SAMPLES } from "@/data/portfolio";
import { AGENCY_PACKAGES } from "@/data/business";
import { ServiceCategoryVisual } from "@/components/visuals/ServiceVisuals";
import VideoShowcaseGrid from "@/components/sections/VideoShowcaseGrid";
import CTABanner from "@/components/sections/CTABanner";
import { useSEO } from "@/hooks/useSEO";

interface Props {
  config: SubServiceConfig;
}

export default function SubServiceTemplate({ config }: Props) {
  useSEO({
    title: config.title,
    description: config.intro,
    path: config.path,
  });

  const parentPillar = SERVICE_PILLARS.find((p) => p.id === config.category);
  const tierMap = { starter: "basic", business: "standard", enterprise: "premium" } as const;
  const scopeTier = config.pricingNote?.tierId
    ? AGENCY_PACKAGES.find((t) => t.id === tierMap[config.pricingNote!.tierId!])
    : undefined;

  const relevantProjects =
    config.category === "web"
      ? VERIFIED_PROJECTS.slice(0, 2)
      : config.slug === "website-seo"
      ? VERIFIED_PROJECTS.filter((p) => p.secondaryCategories?.includes("SEO"))
      : [];

  return (
    <div>
      {/* Dark Navy Editorial Hero */}
      <section className="bg-navy text-white relative overflow-hidden border-b border-navy-700/80">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
        <div className="container-agency relative py-14 md:py-20">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-xs font-mono text-slate-400 mb-6">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to={config.categoryPath} className="hover:text-white transition-colors">
              {config.categoryLabel}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-tealbrand-light">{config.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="section-eyebrow-dark">{config.eyebrow}</span>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-display font-bold text-white leading-[1.14]">
                {config.headline}
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                {config.intro}
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to={`/contact?service=${encodeURIComponent(config.inquiryPreset)}`}
                  className="inline-flex items-center gap-2 bg-electric hover:bg-electric-dark text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-all shadow-accent"
                >
                  Start a Project <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/book-a-call"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors"
                >
                  <Calendar className="w-4 h-4 text-tealbrand-light" />
                  Book a Free 30-Min Call
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ServiceCategoryVisual type={config.visualType} />
            </div>
          </div>
        </div>
      </section>

      {/* Sibling Sub-Service Switcher */}
      {parentPillar && (
        <div className="bg-white border-b border-border">
          <div className="container-agency py-3 flex items-center gap-2 overflow-x-auto">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 mr-2 shrink-0">
              {parentPillar.shortTitle}:
            </span>
            {parentPillar.subLinks.map((sub) => {
              const active = sub.path === config.path;
              return (
                <Link
                  key={sub.path}
                  to={sub.path}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? "bg-navy text-white"
                      : "text-slate-600 hover:text-navy hover:bg-slate-100"
                  }`}
                >
                  {sub.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Problems Solved + Key Benefits */}
      <section className="section-space">
        <div className="container-agency grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 editorial-card p-7 sm:p-8">
            <span className="section-eyebrow">Challenges We Solve</span>
            <h2 className="text-2xl font-display font-bold text-navy mt-2 mb-5">
              Common bottlenecks this service fixes
            </h2>
            <ul className="space-y-3.5">
              {config.problemsSolved.map((problem) => (
                <li key={problem} className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed">
                  <AlertCircle className="w-4 h-4 text-electric shrink-0 mt-0.5" />
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 editorial-card p-7 sm:p-8 bg-slate-50/50">
            <span className="section-eyebrow">Key Benefits</span>
            <h2 className="text-2xl font-display font-bold text-navy mt-2 mb-5">
              What you gain with NexaVanta Digital
            </h2>
            <ul className="space-y-3.5">
              {config.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-tealbrand shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What's Included Grid */}
      <section className="section-space bg-white border-y border-border/80">
        <div className="container-agency">
          <div className="max-w-2xl mb-12">
            <span className="section-eyebrow">Scope &amp; Deliverables</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy mt-2">
              What is included in {config.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {config.included.map((item, idx) => (
              <div key={item.title} className="editorial-card p-6 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-semibold text-electric">
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-display font-bold text-navy mt-2 mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Transparent Platform/SEO Accuracy Notice */}
          {config.disclaimer && (
            <div className="mt-10 p-5 rounded-xl bg-slate-50 border border-border flex items-start gap-3.5">
              <Info className="w-5 h-5 text-electric shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {config.disclaimer}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Execution Workflow */}
      <section className="section-space">
        <div className="container-agency">
          <div className="max-w-2xl mb-12">
            <span className="section-eyebrow">How It Runs</span>
            <h2 className="text-3xl font-display font-bold text-navy mt-2">
              Structured execution from first call to delivery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {config.workflow.map((w) => (
              <div key={w.step} className="editorial-card p-6 relative">
                <div className="font-mono text-xs font-bold text-electric bg-electric/10 inline-block px-2.5 py-1 rounded mb-4">
                  STEP {w.step}
                </div>
                <h3 className="text-lg font-display font-bold text-navy mb-2">{w.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{w.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Summary Block */}
      {config.pricingNote && (
        <section className="pb-16">
          <div className="container-agency">
            <div className="rounded-xl bg-white border border-border p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 shadow-subtle">
              <div className="max-w-2xl space-y-2">
                <span className="section-eyebrow">
                  Custom Project Quote
                </span>
                <h3 className="text-2xl font-display font-bold text-navy">
                  {scopeTier
                    ? `${scopeTier.name} Plan (${scopeTier.priceLabel}) & Custom Quotes`
                    : "Basic ($375), Standard ($750), Premium ($1,500) & Custom Quotes"}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{config.pricingNote.summary}</p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  to={`/contact?service=${encodeURIComponent(config.inquiryPreset)}`}
                  className="inline-flex items-center gap-2 bg-navy hover:bg-navy-800 text-white text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
                >
                  Request a Quote <ArrowRight className="w-4 h-4 text-tealbrand-light" />
                </Link>
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 border border-border hover:border-navy text-navy text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
                >
                  View Pricing Page
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Real Video Samples on Video & Social Media Subpages */}
      {(config.category === "video" || config.category === "social") && VIDEO_SAMPLES.length > 0 && (
        <section className="section-space bg-white border-t border-border/80">
          <div className="container-agency">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="section-eyebrow">
                  {config.category === "social" ? "Social Video Content" : "Editing Samples"}
                </span>
                <h2 className="text-3xl font-display font-bold text-navy mt-2">
                  {config.category === "social"
                    ? "Short-form videos tailored for social feeds"
                    : "Watch our video editing work"}
                </h2>
              </div>
              <Link to="/portfolio?category=Video+Editing" className="text-sm font-semibold text-electric hover:text-electric-dark inline-flex items-center gap-1">
                All video samples <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <VideoShowcaseGrid samples={VIDEO_SAMPLES} />
          </div>
        </section>
      )}

      {/* Relevant Genuine Projects (only shown where real verified projects exist) */}
      {relevantProjects.length > 0 && (
        <section className="section-space bg-white border-t border-border/80">
          <div className="container-agency">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="section-eyebrow">Verified Work</span>
                <h2 className="text-3xl font-display font-bold text-navy mt-2">
                  Related live projects
                </h2>
              </div>
              <Link to="/portfolio" className="text-sm font-semibold text-electric hover:text-electric-dark inline-flex items-center gap-1">
                View full portfolio <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relevantProjects.map((project) => (
                <div key={project.id} className="editorial-card p-6 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-tealbrand font-semibold">
                      {project.typeLabel}
                    </span>
                    <h3 className="text-xl font-display font-bold text-navy mt-1.5 mb-2.5">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">{project.summary}</p>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded bg-slate-100 text-slate-700 text-xs font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric hover:text-electric-dark"
                  >
                    Visit Live Site <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Service-Specific FAQs */}
      <section className="section-space bg-slate-50/70 border-t border-border/80">
        <div className="container-agency max-w-4xl">
          <div className="mb-10">
            <span className="section-eyebrow">Frequently Asked Questions</span>
            <h2 className="text-3xl font-display font-bold text-navy mt-2">
              Questions about {config.title}
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {config.faqs.map((faq, idx) => (
              <AccordionItem
                key={faq.question}
                value={`faq-${idx}`}
                className="bg-white border border-border rounded-xl px-6 data-[state=open]:border-electric/40"
              >
                <AccordionTrigger className="text-left font-display font-semibold text-navy hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-slate-600 leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CTABanner
        title={`Ready to get started with ${config.title}?`}
        description="Tell us about your business goals or bundle this service with web development, social media management, video editing, or SEO. We reply within one working day."
        primaryTo={`/contact?service=${encodeURIComponent(config.inquiryPreset)}`}
      />
    </div>
  );
}
