import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";

interface CTABannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export default function CTABanner({
  eyebrow = "Ready to Grow",
  title = "Build a stronger digital presence with one coordinated partner.",
  description = "Hire NexaVanta Digital for a single focused service or combine web development, social media management, video editing, and SEO into a tailored growth plan. Start with a free 30-minute consultation call.",
  primaryLabel = "Start a Project",
  primaryTo = "/contact",
  secondaryLabel = "Book a Free 30-Min Call",
  secondaryTo = "/book-a-call",
}: CTABannerProps) {
  return (
    <section className="section-space">
      <div className="container-agency">
        <div className="relative rounded-2xl bg-navy text-white overflow-hidden border border-navy-700/80 shadow-navy">
          <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
          <div
            className="absolute -right-24 -top-24 w-96 h-96 rounded-full opacity-25 blur-3xl pointer-events-none"
            style={{ background: "radial-gradient(circle, #1D6FF2 0%, transparent 70%)" }}
          />
          <div className="relative px-6 py-12 sm:px-12 sm:py-16 lg:flex lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
              <span className="section-eyebrow-dark">{eyebrow}</span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-white mt-3 leading-tight">
                {title}
              </h2>
              <p className="text-slate-300 mt-4 text-base leading-relaxed">
                {description}
              </p>
            </div>

            <div className="mt-8 lg:mt-0 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
              <Link
                to={primaryTo}
                className="inline-flex items-center justify-center gap-2 bg-electric hover:bg-electric-dark text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-all shadow-accent"
              >
                {primaryLabel}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={secondaryTo}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors"
              >
                <Calendar className="w-4 h-4 text-tealbrand-light" />
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
