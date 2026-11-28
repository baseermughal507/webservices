import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { AGENCY } from "@/data/business";
import { useSEO } from "@/hooks/useSEO";

export default function TermsPage() {
  useSEO({
    title: "Terms of Service",
    description: `Terms governing the use of ${AGENCY.brandName}'s website and digital agency proposals.`,
    path: "/terms",
  });

  return (
    <section className="section-space">
      <div className="container-agency max-w-3xl space-y-8">
        <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-electric hover:underline">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </Link>

        <div className="space-y-2 border-b border-border pb-6">
          <span className="section-eyebrow">Legal</span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-navy">Terms of Service</h1>
          <p className="text-xs font-mono text-slate-500">Applies to {AGENCY.brandName}</p>
        </div>

        <div className="space-y-6 text-sm text-slate-600 leading-relaxed">
          <div>
            <h2 className="text-lg font-display font-bold text-navy mb-2">1. Services &amp; Proposals</h2>
            <p>
              {AGENCY.brandName} provides web development, custom software, social media management, video editing, content creation, and platform-specific SEO services. Indicative starting prices published on this website are a guide and do not constitute a binding offer. The exact scope, fee, deliverables, and timeline of any engagement are fixed exclusively in a written proposal or statement of work agreed by both parties.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-display font-bold text-navy mb-2">2. Payments &amp; Invoicing</h2>
            <p>
              Invoices are payable according to the schedule specified in the signed proposal (typically 50% to begin and 50% upon delivery for fixed-scope projects, or monthly terms for ongoing retainers). Currency conversion fees, bank charges, or applicable local taxes remain the client's responsibility unless specified otherwise in writing.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-display font-bold text-navy mb-2">3. Intellectual Property &amp; Client Ownership</h2>
            <p>
              Website content, branding, and visual materials on this site belong to {AGENCY.brandName}. Ownership of custom work produced for a client transfers to the client upon full payment as detailed in the engagement agreement. We retain rights to general-purpose pre-existing tools, libraries, and technical know-how.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-display font-bold text-navy mb-2">4. SEO &amp; Platform Disclaimers</h2>
            <p>
              {AGENCY.brandName} operates independently of Google, YouTube, TikTok, Instagram, and Facebook. Organic search rankings, social media reach, views, followers, and sales depend on competition, audience demand, content quality, consistency, and third-party platform algorithms; therefore, specific ranking or traffic outcomes are not guaranteed.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-display font-bold text-navy mb-2">5. Contact</h2>
            <p>
              Questions regarding these terms may be sent to{" "}
              <a href={`mailto:${AGENCY.contact.email}`} className="text-electric hover:underline">
                {AGENCY.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
