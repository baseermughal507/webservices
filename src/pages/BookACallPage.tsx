import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  Clock,
  CheckCircle2,
  Phone,
  Mail,
  ShieldCheck,
  Send,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { AGENCY } from "@/data/business";
import { useSEO } from "@/hooks/useSEO";

const CALL_TOPICS = [
  "Website Development / Redesign",
  "E-Commerce / Custom Software",
  "Social Media Management (YouTube, TikTok, Instagram, Facebook)",
  "Video Editing & Content Creation",
  "Platform SEO (Website, YouTube, Instagram, TikTok)",
  "Multi-Service Digital Growth Bundle",
];

const CALL_CHANNELS = ["WhatsApp Call", "Google Meet / Zoom", "Direct Phone Call"];

export default function BookACallPage() {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [timezone, setTimezone] = useState("");
  const [channel, setChannel] = useState(CALL_CHANNELS[0]);
  const [topic, setTopic] = useState(CALL_TOPICS[0]);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [requested, setRequested] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useSEO({
    title: "Book a Free Consultation Call — NexaVanta Digital",
    description:
      "Request a free consultation call with NexaVanta Digital to discuss web development, social media management, video editing, or platform-specific SEO.",
    path: "/book-a-call",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !email.trim() || !preferredDate.trim() || !preferredTime.trim()) {
      setErrorMsg("Please fill in your name, email address, preferred date, and preferred time.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address so we can confirm your call.");
      return;
    }

    const payload = {
      requestType: "Free Consultation Call Request",
      name: name.trim(),
      email: email.trim(),
      phoneOrWhatsApp: phone.trim() || "Not provided",
      preferredDate,
      preferredTime,
      timezone: timezone.trim() || "Not specified",
      preferredChannel: channel,
      topic,
      notes: notes.trim() || "None",
      _subject: `Consultation Call Request — ${name.trim()} (${preferredDate})`,
    };

    try {
      setLoading(true);
      const response = await fetch(AGENCY.contact.formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setRequested(true);
        toast({
          title: "Call request submitted",
          description: "We will confirm your exact time slot via email or WhatsApp within 24 hours.",
        });
      } else {
        const errData = await response.json().catch(() => null);
        const detail = errData?.errors?.[0]?.message;
        setErrorMsg(
          detail
            ? `Submission error: ${detail}`
            : `Could not submit your call request right now. Please message us directly on WhatsApp (${AGENCY.contact.whatsappDisplay}).`
        );
      }
    } catch {
      setErrorMsg("Network error submitting your request. Please try again or reach us directly on WhatsApp.");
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
            <span className="section-eyebrow-dark">Free {AGENCY.contact.consultationDuration} Consultation</span>
            <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white leading-tight">
              Request a free consultation call.
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Share your preferred time below—or message us directly on WhatsApp—to walk through your goals in plain language. We confirm every slot personally and follow up with clear next steps and a written quote.
            </p>
          </div>
        </div>
      </section>

      {/* Main Layout */}
      <section className="section-space">
        <div className="container-agency grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Consultation Request Form (Honest Request Flow — No Fake Instant Booking) */}
          <div className="lg:col-span-7">
            <div className="editorial-card p-6 sm:p-9">
              {requested ? (
                <div className="py-10 text-center space-y-5 max-w-lg mx-auto">
                  <div className="w-14 h-14 rounded-full bg-tealbrand/15 text-tealbrand flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-display font-bold text-navy">
                    Consultation request sent
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Thank you, <strong className="text-navy">{name}</strong>. Your preferred slot (<strong className="text-navy">{preferredDate} at {preferredTime}</strong>) has been sent to our team. Please note your appointment is confirmed once we reply via email or WhatsApp within 24 hours.
                  </p>
                  <div className="pt-3 flex flex-wrap justify-center gap-3">
                    <a
                      href={`${AGENCY.contact.whatsappUrl}?text=${encodeURIComponent(
                        `Hi NexaVanta Digital! I just requested a free call for ${preferredDate} at ${preferredTime} regarding ${topic}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#128C7E] hover:bg-[#0E7266] text-white text-sm font-semibold px-5 py-3 rounded-lg"
                    >
                      <FaWhatsapp className="w-4 h-4" /> Confirm Faster on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setRequested(false)}
                      className="inline-flex items-center gap-2 border border-border text-navy text-sm font-semibold px-5 py-3 rounded-lg hover:bg-slate-50"
                    >
                      Request Another Time
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-mono text-electric font-semibold uppercase tracking-wider mb-1">
                      <Calendar className="w-3.5 h-3.5" /> Free {AGENCY.contact.consultationDuration} Discovery Call
                    </div>
                    <h2 className="text-2xl font-display font-bold text-navy">
                      Choose your preferred time slot
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      Submitting this form sends a consultation request to our team—we confirm your exact slot promptly via email or WhatsApp.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2.5">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="call-name" className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                        Your Name *
                      </label>
                      <Input
                        id="call-name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="bg-slate-50/50"
                      />
                    </div>
                    <div>
                      <label htmlFor="call-email" className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                        Email Address *
                      </label>
                      <Input
                        id="call-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="bg-slate-50/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="call-phone" className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                        WhatsApp / Phone <span className="text-slate-400 normal-case font-normal">(optional)</span>
                      </label>
                      <Input
                        id="call-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+92 300 0000000"
                        className="bg-slate-50/50"
                      />
                    </div>
                    <div>
                      <label htmlFor="call-channel" className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                        Preferred Call Platform
                      </label>
                      <select
                        id="call-channel"
                        value={channel}
                        onChange={(e) => setChannel(e.target.value)}
                        className="w-full h-10 rounded-md border border-input bg-slate-50/50 px-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        {CALL_CHANNELS.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="call-date" className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                        Preferred Date *
                      </label>
                      <Input
                        id="call-date"
                        type="date"
                        required
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="bg-slate-50/50"
                      />
                    </div>
                    <div>
                      <label htmlFor="call-time" className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                        Preferred Time *
                      </label>
                      <Input
                        id="call-time"
                        type="time"
                        required
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="bg-slate-50/50"
                      />
                    </div>
                    <div>
                      <label htmlFor="call-tz" className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                        Time Zone
                      </label>
                      <Input
                        id="call-tz"
                        type="text"
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                        placeholder="e.g. PKT, GST, GMT, EST"
                        className="bg-slate-50/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="call-topic" className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                      Primary Discussion Topic
                    </label>
                    <select
                      id="call-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full h-10 rounded-md border border-input bg-slate-50/50 px-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      {CALL_TOPICS.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="call-notes" className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                      Brief Project Notes <span className="text-slate-400 normal-case font-normal">(optional)</span>
                    </label>
                    <Textarea
                      id="call-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share your website or social links, goals, or any questions you'd like us to prepare for..."
                      className="bg-slate-50/50"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 bg-electric hover:bg-electric-dark disabled:opacity-60 text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-all shadow-accent"
                  >
                    <Send className="w-4 h-4" />
                    {loading ? "Sending Request..." : "Request Free Consultation Call"}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right: Agenda & Instant Direct Contact */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="editorial-card p-7 space-y-5">
              <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-electric font-semibold">
                <Clock className="w-4 h-4" /> What to Expect
              </div>
              <h2 className="text-2xl font-display font-bold text-navy">
                Focused, practical, and jargon-free
              </h2>
              <ul className="space-y-3 text-sm text-slate-600">
                {[
                  "We listen first to understand your business, audience, and current website or social channels.",
                  "You can discuss a single service or combine web development, social media, video editing, and SEO.",
                  "We share honest technical and creative recommendations tailored to your goals.",
                  "After the call, you receive clear next steps and a written custom quote.",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-tealbrand shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Instant Scheduling Options */}
            <div className="rounded-xl bg-navy text-white p-6 space-y-4">
              <h3 className="text-lg font-display font-bold">Need to talk sooner?</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Reach out directly on WhatsApp, phone, or email to arrange a call right away.
              </p>
              <div className="space-y-2.5 text-xs">
                <a
                  href={AGENCY.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#128C7E] hover:bg-[#0E7266] text-white font-semibold px-4 py-3 rounded-lg transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" /> WhatsApp {AGENCY.contact.whatsappDisplay}
                </a>
                <a
                  href={AGENCY.contact.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold px-4 py-3 rounded-lg transition-colors"
                >
                  <Phone className="w-4 h-4 text-tealbrand-light" /> Call {AGENCY.contact.phoneDisplay}
                </a>
                <a
                  href={`mailto:${AGENCY.contact.email}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold px-4 py-3 rounded-lg transition-colors"
                >
                  <Mail className="w-4 h-4 text-tealbrand-light" /> {AGENCY.contact.email}
                </a>
              </div>
              <div className="pt-2 border-t border-white/10">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-tealbrand-light hover:text-white"
                >
                  Or fill out the full multi-service project brief <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="editorial-card p-5 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-tealbrand shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600 leading-relaxed">
                <strong className="text-navy block mb-0.5">Optional NDA available</strong>
                Let us know if you would like a confidentiality agreement signed prior to discussing sensitive business details.
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
