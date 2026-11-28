import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Mail,
  Phone,
  Clock,
  Calendar,
  CheckCircle2,
  Send,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { FaWhatsapp, FaLinkedinIn } from "react-icons/fa";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { AGENCY } from "@/data/business";
import { ALL_INQUIRY_SERVICES, ALL_PLATFORMS } from "@/data/services";
import { useSEO } from "@/hooks/useSEO";

const BUDGET_OPTIONS = [
  "Under US$500",
  "US$500 – US$1,000",
  "US$1,000 – US$3,000",
  "US$3,000 – US$10,000",
  "US$10,000+",
  "Monthly Retainer / Custom Quote",
  "Not sure yet",
];

const TIMELINE_OPTIONS = [
  "As soon as possible (1–2 weeks)",
  "Within 1 month",
  "1 to 3 months",
  "Ongoing monthly partnership",
  "Flexible / Exploring options",
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const { toast } = useToast();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useSEO({
    title: "Contact — Start a Project with NexaVanta Digital",
    description:
      "Request a custom quote from NexaVanta Digital. Select multiple services across Web Development, Social Media Management, Video Editing, and SEO.",
    path: "/contact",
  });

  useEffect(() => {
    const preset = searchParams.get("service");
    if (!preset) return;
    const lower = preset.toLowerCase();
    const allFlat = ALL_INQUIRY_SERVICES.flatMap((g) => g.items);
    const matched = allFlat.filter(
      (item) =>
        item.toLowerCase().includes(lower) ||
        lower.includes(item.toLowerCase().split(" ")[0])
    );
    if (matched.length > 0) {
      setSelectedServices((prev) => Array.from(new Set([...prev, matched[0]])));
    }
    if (lower.includes("youtube")) setSelectedPlatforms((p) => Array.from(new Set([...p, "YouTube"])));
    if (lower.includes("tiktok")) setSelectedPlatforms((p) => Array.from(new Set([...p, "TikTok"])));
    if (lower.includes("instagram")) setSelectedPlatforms((p) => Array.from(new Set([...p, "Instagram"])));
    if (lower.includes("facebook")) setSelectedPlatforms((p) => Array.from(new Set([...p, "Facebook"])));
    if (lower.includes("web") || lower.includes("store") || lower.includes("software")) {
      setSelectedPlatforms((p) => Array.from(new Set([...p, "Website"])));
    }
  }, [searchParams]);

  const toggleItem = (list: string[], value: string, setter: (v: string[]) => void) => {
    if (list.includes(value)) {
      setter(list.filter((i) => i !== value));
    } else {
      setter([...list, value]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !email.trim() || !description.trim()) {
      setErrorMsg("Please complete your name, email address, and project description.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address so we can reply to you.");
      return;
    }

    const payload = {
      name: name.trim(),
      email: email.trim(),
      company: company.trim() || "Not provided",
      servicesRequired: selectedServices.length > 0 ? selectedServices.join(", ") : "General Inquiry",
      platformsInvolved: selectedPlatforms.length > 0 ? selectedPlatforms.join(", ") : "Not specified",
      estimatedBudget: budget || "Not specified",
      projectTimeline: timeline || "Not specified",
      message: description.trim(),
      _subject: `NexaVanta Digital Inquiry — ${name.trim()} (${selectedServices.length || 1} service${selectedServices.length > 1 ? "s" : ""})`,
    };

    try {
      setLoading(true);
      const response = await fetch(AGENCY.contact.formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setSubmitted(true);
        toast({
          title: "Project inquiry sent",
          description: "Thank you. We will review your details and reply within 24 hours.",
        });
      } else {
        const errData = await response.json().catch(() => null);
        const detail = errData?.errors?.[0]?.message;
        setErrorMsg(
          detail
            ? `Submission error: ${detail}`
            : `We could not submit the form right now. Please try again or email ${AGENCY.contact.email} directly.`
        );
      }
    } catch {
      setErrorMsg("Network error while sending your inquiry. Please check your connection or message us on WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy text-white relative overflow-hidden border-b border-navy-700/80">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
        <div className="container-agency relative py-14 md:py-20">
          <div className="max-w-3xl space-y-4">
            <span className="section-eyebrow-dark">Start a Project</span>
            <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white leading-tight">
              Tell us what you want to build, manage, or grow.
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Select a single service or combine multiple services across web development, social media management, video editing, and SEO. We read every inquiry personally and typically reply within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content: Multi-Service Form + Your Direct Contact Info */}
      <section className="section-space">
        <div className="container-agency grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Multi-Service Inquiry Form */}
          <div className="lg:col-span-8">
            <div className="editorial-card p-6 sm:p-9">
              {submitted ? (
                <div className="py-10 text-center space-y-5 max-w-lg mx-auto">
                  <div className="w-14 h-14 rounded-full bg-tealbrand/15 text-tealbrand flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-display font-bold text-navy">
                    Your inquiry has been received
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Thank you, <strong className="text-navy">{name}</strong>. We have received your project brief and will reply to <strong className="text-navy">{email}</strong> within 24 hours.
                  </p>
                  <div className="pt-3 flex flex-wrap justify-center gap-3">
                    <a
                      href={AGENCY.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#128C7E] hover:bg-[#0E7266] text-white text-sm font-semibold px-5 py-3 rounded-lg"
                    >
                      <FaWhatsapp className="w-4 h-4" /> Chat on WhatsApp Now
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setCompany("");
                        setSelectedServices([]);
                        setSelectedPlatforms([]);
                        setBudget("");
                        setTimeline("");
                        setDescription("");
                      }}
                      className="inline-flex items-center gap-2 border border-border text-navy text-sm font-semibold px-5 py-3 rounded-lg hover:bg-slate-50"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                  <div>
                    <h2 className="text-2xl font-display font-bold text-navy">Project Inquiry Brief</h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Plain language is fine—select as many services and platforms as you need.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2.5">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Contact Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
                        Your Name *
                      </label>
                      <Input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="bg-slate-50/50"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
                        Email Address *
                      </label>
                      <Input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="bg-slate-50/50"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="contact-company" className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
                        Company or Brand Name <span className="text-slate-400 normal-case font-normal">(optional)</span>
                      </label>
                      <Input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Your business, channel, or creator brand"
                        className="bg-slate-50/50"
                      />
                    </div>
                  </div>

                  {/* Multi-Select Services Required */}
                  <div className="space-y-4 pt-2 border-t border-border/70">
                    <div className="flex items-center justify-between gap-2">
                      <span className="block text-xs font-semibold uppercase tracking-wider text-navy">
                        Services Required (select all that apply)
                      </span>
                      {selectedServices.length > 0 && (
                        <span className="text-xs font-mono text-electric font-semibold">
                          {selectedServices.length} selected
                        </span>
                      )}
                    </div>

                    <div className="space-y-4">
                      {ALL_INQUIRY_SERVICES.map((group) => (
                        <div key={group.group} className="space-y-2">
                          <div className="text-xs font-mono text-slate-500">{group.group}</div>
                          <div className="flex flex-wrap gap-2">
                            {group.items.map((item) => {
                              const active = selectedServices.includes(item);
                              return (
                                <button
                                  key={item}
                                  type="button"
                                  onClick={() => toggleItem(selectedServices, item, setSelectedServices)}
                                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors text-left ${
                                    active
                                      ? "bg-navy text-white border-navy"
                                      : "bg-white text-slate-700 border-border hover:border-electric/50 hover:text-navy"
                                  }`}
                                >
                                  {active ? "✓ " : "+ "}
                                  {item}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Multi-Select Platforms Involved */}
                  <div className="space-y-3 pt-2 border-t border-border/70">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-navy">
                      Platforms Involved
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {ALL_PLATFORMS.map((platform) => {
                        const active = selectedPlatforms.includes(platform);
                        return (
                          <button
                            key={platform}
                            type="button"
                            onClick={() => toggleItem(selectedPlatforms, platform, setSelectedPlatforms)}
                            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                              active
                                ? "bg-electric text-white border-electric"
                                : "bg-slate-50 text-slate-700 border-border hover:border-electric/50"
                            }`}
                          >
                            {platform}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Budget & Timeline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-border/70">
                    <div>
                      <label htmlFor="contact-budget" className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
                        Estimated Budget
                      </label>
                      <select
                        id="contact-budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full h-10 rounded-md border border-input bg-slate-50/50 px-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        <option value="">Select an estimate (optional)</option>
                        {BUDGET_OPTIONS.map((b) => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="contact-timeline" className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
                        Project Timeline
                      </label>
                      <select
                        id="contact-timeline"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full h-10 rounded-md border border-input bg-slate-50/50 px-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        <option value="">Select target timeline (optional)</option>
                        {TIMELINE_OPTIONS.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Project Description */}
                  <div>
                    <label htmlFor="contact-description" className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
                      Project Description *
                    </label>
                    <Textarea
                      id="contact-description"
                      required
                      rows={5}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Share your goals, links to any existing website or social accounts, and what you'd like us to build or manage..."
                      className="bg-slate-50/50"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-slate-500">
                      Your details are used only to respond to your inquiry. See our{" "}
                      <Link to="/privacy" className="text-electric hover:underline">
                        Privacy Policy
                      </Link>
                      .
                    </p>
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center justify-center gap-2 bg-electric hover:bg-electric-dark disabled:opacity-60 text-white font-semibold text-sm px-7 py-3.5 rounded-lg transition-all shadow-accent shrink-0"
                    >
                      <Send className="w-4 h-4" />
                      {loading ? "Sending Inquiry..." : "Submit Project Inquiry"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right: Direct Verified Contact Channels (Your Real Details) */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="editorial-card p-6 space-y-5">
              <div>
                <span className="section-eyebrow">Direct Contact</span>
                <h3 className="text-xl font-display font-bold text-navy mt-1">
                  Prefer a direct conversation?
                </h3>
              </div>

              <div className="space-y-3.5 text-sm">
                <a
                  href={AGENCY.contact.phoneHref}
                  className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50 hover:bg-electric/[0.06] border border-border transition-colors"
                >
                  <Phone className="w-4 h-4 text-electric shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-navy text-xs uppercase tracking-wider">Phone</div>
                    <div className="text-slate-700">{AGENCY.contact.phoneDisplay}</div>
                  </div>
                </a>

                <a
                  href={`mailto:${AGENCY.contact.email}`}
                  className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50 hover:bg-electric/[0.06] border border-border transition-colors"
                >
                  <Mail className="w-4 h-4 text-electric shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-navy text-xs uppercase tracking-wider">Email</div>
                    <div className="text-slate-700 break-all">{AGENCY.contact.email}</div>
                  </div>
                </a>

                <a
                  href={AGENCY.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50 hover:bg-tealbrand/[0.07] border border-border transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4 text-tealbrand shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-navy text-xs uppercase tracking-wider">WhatsApp</div>
                    <div className="text-slate-700">{AGENCY.contact.whatsappDisplay}</div>
                  </div>
                </a>

                <a
                  href={AGENCY.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50 hover:bg-electric/[0.06] border border-border transition-colors"
                >
                  <FaLinkedinIn className="w-4 h-4 text-electric shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-navy text-xs uppercase tracking-wider">LinkedIn</div>
                    <div className="text-slate-700">Connect on LinkedIn</div>
                  </div>
                </a>

                <div className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50 border border-border">
                  <Clock className="w-4 h-4 text-navy shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-navy text-xs uppercase tracking-wider">Response Time</div>
                    <div className="text-slate-700 text-xs">{AGENCY.workingHours}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Book a Free Call Card */}
            <div className="rounded-xl bg-navy text-white p-6 space-y-4 border border-navy-700/80">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-tealbrand-light">
                <Calendar className="w-4 h-4" /> Free Consultation Call
              </div>
              <h3 className="text-lg font-display font-bold">
                Want to discuss your project live?
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Request a free 30-minute consultation call or reach us directly on WhatsApp to walk through your project goals.
              </p>
              <Link
                to="/book-a-call"
                className="w-full inline-flex items-center justify-center gap-2 bg-electric hover:bg-electric-dark text-white text-xs font-semibold px-4 py-3 rounded-lg transition-colors"
              >
                Request a Free Call
              </Link>
            </div>

            {/* Confidentiality Note */}
            <div className="p-5 rounded-xl bg-white border border-border flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-tealbrand shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600 leading-relaxed">
                <strong className="text-navy block mb-0.5">Confidential by default</strong>
                Need an NDA before sharing sensitive specifications or business plans? Mention it in your brief and we will sign before reviewing details.
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
