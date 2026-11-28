import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { FAQ_CATEGORIES } from "@/data/faq";
import CTABanner from "@/components/sections/CTABanner";
import { useSEO } from "@/hooks/useSEO";

export default function FAQPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [query, setQuery] = useState("");

  useSEO({
    title: "FAQ — Services, SEO, Social Media, Pricing, Payment & Ownership",
    description:
      "Plain-language answers to frequently asked questions about NexaVanta Digital's websites, social media management, video editing, platform SEO, pricing, payment terms, and ownership.",
    path: "/faq",
  });

  const normalizedQuery = query.trim().toLowerCase();

  const visibleCategories = FAQ_CATEGORIES.filter(
    (cat) => selectedCategory === "all" || cat.id === selectedCategory
  )
    .map((cat) => ({
      ...cat,
      items: cat.items.filter(
        (item) =>
          !normalizedQuery ||
          item.question.toLowerCase().includes(normalizedQuery) ||
          item.answer.toLowerCase().includes(normalizedQuery)
      ),
    }))
    .filter((cat) => cat.items.length > 0);

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy text-white relative overflow-hidden border-b border-navy-700/80">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
        <div className="container-agency relative py-14 md:py-20">
          <div className="max-w-3xl space-y-5">
            <span className="section-eyebrow-dark">Frequently Asked Questions</span>
            <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white leading-tight">
              Straight answers in plain language.
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Everything you need to know about our services, web development, YouTube/TikTok/Instagram/Facebook management, video editing, platform SEO, pricing, payment terms, and client ownership.
            </p>

            {/* Quick Search */}
            <div className="relative max-w-xl pt-2">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 translate-y-[-20%]" />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions (e.g., ownership, YouTube SEO, payment, NDA)..."
                className="pl-10 h-11 bg-navy-800/90 border-white/15 text-white placeholder:text-slate-400"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <div className="bg-white border-b border-border sticky top-[72px] z-30">
        <div className="container-agency py-3 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`px-3.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedCategory === "all"
                ? "bg-navy text-white"
                : "bg-slate-100 text-slate-600 hover:text-navy"
            }`}
          >
            All Topics
          </button>
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat.id
                  ? "bg-navy text-white"
                  : "bg-slate-100 text-slate-600 hover:text-navy"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* FAQ Accordions */}
      <section className="section-space">
        <div className="container-agency max-w-4xl space-y-12">
          {visibleCategories.length === 0 ? (
            <div className="text-center py-12 editorial-card p-8 space-y-3">
              <p className="font-display font-bold text-navy text-lg">No matching questions found</p>
              <p className="text-sm text-slate-600">
                Try another keyword or reach out directly—we reply within one working day.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric hover:text-electric-dark pt-2"
              >
                Ask us directly <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            visibleCategories.map((category) => (
              <div key={category.id}>
                <div className="mb-5">
                  <h2 className="text-2xl font-display font-bold text-navy">{category.title}</h2>
                  <p className="text-sm text-slate-500 mt-1">{category.description}</p>
                </div>

                <Accordion type="single" collapsible className="space-y-3">
                  {category.items.map((item, idx) => (
                    <AccordionItem
                      key={item.question}
                      value={`${category.id}-${idx}`}
                      className="bg-white border border-border rounded-xl px-6 data-[state=open]:border-electric/40"
                    >
                      <AccordionTrigger className="text-left font-display font-semibold text-navy hover:no-underline py-5">
                        {item.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm text-slate-600 leading-relaxed pb-5">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))
          )}
        </div>
      </section>

      <CTABanner
        title="Still have a specific question about your project?"
        description="Send us a message or book a free 30-minute consultation call. A real specialist replies within one working day."
      />
    </div>
  );
}
