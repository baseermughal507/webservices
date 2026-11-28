import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ExternalLink, CheckCircle2, ArrowRight, Info } from "lucide-react";
import {
  VERIFIED_PROJECTS,
  VIDEO_SAMPLES,
  DEMONSTRATION_SHOWCASE,
  PortfolioCategory,
} from "@/data/portfolio";
import VideoShowcaseGrid from "@/components/sections/VideoShowcaseGrid";
import CTABanner from "@/components/sections/CTABanner";
import { useSEO } from "@/hooks/useSEO";

const CATEGORIES: ("All" | PortfolioCategory)[] = [
  "All",
  "Websites",
  "Social Media",
  "Video Editing",
  "SEO",
  "Creative Work",
];

export default function PortfolioPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get("category") as "All" | PortfolioCategory | null;
  const [activeCategory, setActiveCategory] = useState<"All" | PortfolioCategory>(
    initialCat && CATEGORIES.includes(initialCat) ? initialCat : "All"
  );

  useEffect(() => {
    const param = searchParams.get("category") as "All" | PortfolioCategory | null;
    if (param && CATEGORIES.includes(param)) {
      setActiveCategory(param);
    }
  }, [searchParams]);

  useSEO({
    title: "Portfolio — Live Projects & Demonstration Showcases",
    description:
      "Explore NexaVanta Digital's live websites alongside clearly labeled demonstration showcases across Social Media, Video Editing, SEO, and Creative Work.",
    path: "/portfolio",
  });

  const handleFilter = (cat: "All" | PortfolioCategory) => {
    setActiveCategory(cat);
    if (cat === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredVerified =
    activeCategory === "All"
      ? VERIFIED_PROJECTS
      : VERIFIED_PROJECTS.filter(
          (p) => p.category === activeCategory || p.secondaryCategories?.includes(activeCategory)
        );

  const filteredDemos =
    activeCategory === "All"
      ? DEMONSTRATION_SHOWCASE
      : DEMONSTRATION_SHOWCASE.filter((d) => d.category === activeCategory);

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy text-white relative overflow-hidden border-b border-navy-700/80">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
        <div className="container-agency relative py-16 md:py-24">
          <div className="max-w-3xl space-y-5">
            <span className="section-eyebrow-dark">Our Work &amp; Standards</span>
            <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white leading-tight">
              Video editing portfolio and agency demonstration showcases.
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Watch our real short-form video edits below and explore our clearly labeled demonstration frameworks across Websites, Social Media, SEO, and Creative Work.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="bg-white border-b border-border sticky top-[72px] z-30">
        <div className="container-agency py-3.5 flex items-center gap-2 overflow-x-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleFilter(cat)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                activeCategory === cat
                  ? "bg-navy text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-navy"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 1. LIVE PROJECTS */}
      {filteredVerified.length > 0 && (
        <section className="section-space">
          <div className="container-agency">
            <div className="max-w-2xl mb-10">
              <span className="section-eyebrow">Verified Live Work</span>
              <h2 className="text-3xl font-display font-bold text-navy mt-2">
                Live websites &amp; web applications
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2">
                Publicly accessible websites built by our team—each linking directly to its live URL.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
              {filteredVerified.map((project) => (
                <article key={project.id} className="editorial-card overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="relative h-52 bg-navy overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover opacity-35"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/30 p-6 flex flex-col justify-between">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 rounded bg-tealbrand/25 border border-tealbrand/40 text-[11px] font-mono text-tealbrand-light">
                            {project.verifiedType}
                          </span>
                          <span className="text-xs font-mono text-slate-300">{project.location}</span>
                        </div>
                        <div>
                          <div className="text-xs font-mono text-blue-200">{project.typeLabel}</div>
                          <h3 className="text-2xl font-display font-bold text-white mt-1">
                            {project.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 space-y-4">
                      <p className="text-sm text-slate-600 leading-relaxed">{project.summary}</p>
                      <ul className="space-y-1.5">
                        {project.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-tealbrand shrink-0 mt-0.5" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5 pt-1">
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
                  </div>

                  <div className="px-6 py-4 bg-slate-50/70 border-t border-border/70 flex items-center justify-between">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric hover:text-electric-dark"
                    >
                      View Project <ExternalLink className="w-4 h-4" />
                    </a>
                    <Link
                      to={`/contact?service=${encodeURIComponent(project.typeLabel)}`}
                      className="text-xs font-semibold text-navy hover:text-electric"
                    >
                      Build something similar →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 1B. REAL VIDEO EDITING SAMPLES */}
      {(activeCategory === "All" || activeCategory === "Video Editing" || activeCategory === "Social Media") && VIDEO_SAMPLES.length > 0 && (
        <section className="section-space bg-slate-50/70 border-t border-border/80">
          <div className="container-agency">
            <div className="max-w-2xl mb-10">
              <span className="section-eyebrow">Video Editing Work</span>
              <h2 className="text-3xl font-display font-bold text-navy mt-2">
                Edited video clips &amp; short-form reels
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2">
                Continuous muted previews loaded lazily on scroll so your browsing stays smooth and fast.
              </p>
            </div>

            <VideoShowcaseGrid samples={VIDEO_SAMPLES} />
          </div>
        </section>
      )}

      {/* 2. CLEARLY LABELED DEMONSTRATION SHOWCASES */}
      {filteredDemos.length > 0 && (
        <section className="section-space bg-white border-y border-border/80">
          <div className="container-agency">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <span className="section-eyebrow">Demonstration Section</span>
                <h2 className="text-3xl font-display font-bold text-navy mt-2">
                  Agency Demonstration Work — Social, Video, SEO &amp; Creative
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-2">
                  The items below are <strong className="text-navy">internal demonstration frameworks</strong> illustrating our workflow, formatting standards, and deliverables across Social Media, Video Editing, SEO, and Creative Work. They are clearly labeled as demonstration work—not client case studies.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-100 border border-border text-xs font-mono text-slate-600 shrink-0">
                <Info className="w-4 h-4 text-electric" />
                <span>Zero fabricated client metrics</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDemos.map((demo) => (
                <div key={demo.id} className="editorial-card overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="relative h-44 bg-navy overflow-hidden">
                      <img
                        src={demo.image}
                        alt={demo.title}
                        loading="lazy"
                        className="w-full h-full object-cover opacity-35"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/65 to-transparent p-5 flex flex-col justify-between">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded bg-electric/30 border border-electric/45 text-[10px] font-mono uppercase tracking-wider text-white">
                            Demonstration
                          </span>
                          <span className="text-[11px] font-mono text-slate-300">{demo.category}</span>
                        </div>
                        <span className="text-xs font-mono text-tealbrand-light">{demo.platform}</span>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-lg font-display font-bold text-navy mb-2">{demo.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">{demo.summary}</p>
                      <ul className="space-y-1.5">
                        {demo.whatItDemonstrates.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-tealbrand shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-border/70 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1">
                      {demo.formatSpecs.slice(0, 2).map((spec) => (
                        <span key={spec} className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-mono text-slate-700">
                          {spec}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={`/contact?service=${encodeURIComponent(demo.category)}`}
                      className="text-xs font-semibold text-electric hover:text-electric-dark whitespace-nowrap inline-flex items-center gap-1"
                    >
                      Inquire <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABanner />
    </div>
  );
}
