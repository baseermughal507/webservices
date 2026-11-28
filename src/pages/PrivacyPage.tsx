import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { AGENCY } from "@/data/business";
import { useSEO } from "@/hooks/useSEO";

export default function PrivacyPage() {
  useSEO({
    title: "Privacy Policy",
    description: `How ${AGENCY.brandName} handles contact inquiries, call bookings, and visitor privacy.`,
    path: "/privacy",
  });

  return (
    <section className="section-space">
      <div className="container-agency max-w-3xl space-y-8">
        <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-electric hover:underline">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </Link>

        <div className="space-y-2 border-b border-border pb-6">
          <span className="section-eyebrow">Legal</span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-navy">Privacy Policy</h1>
          <p className="text-xs font-mono text-slate-500">Applies to {AGENCY.brandName}</p>
        </div>

        <div className="space-y-6 text-sm text-slate-600 leading-relaxed">
          <div>
            <h2 className="text-lg font-display font-bold text-navy mb-2">1. Who We Are</h2>
            <p>
              {AGENCY.brandName} is responsible for personal information submitted through this website. For any privacy inquiry, contact us at{" "}
              <a href={`mailto:${AGENCY.contact.email}`} className="text-electric hover:underline">
                {AGENCY.contact.email}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-lg font-display font-bold text-navy mb-2">2. Information We Collect</h2>
            <p>
              <strong>Project Inquiries:</strong> When you submit our contact form, we collect your name, email address, optional company name, selected services, platforms, budget/timeline preferences, and project message. Form submissions are delivered via Formspree so our team can respond to your inquiry.
            </p>
            <p className="mt-2">
              <strong>Consultation Call Requests:</strong> When you request a free consultation call through our booking page, your contact information and preferred slot details are delivered via Formspree solely so our team can confirm and conduct your call.
            </p>
            <p className="mt-2">
              <strong>Hosting &amp; Performance Analytics:</strong> This website is hosted on Vercel and uses privacy-conscious Vercel Analytics to understand general site performance without selling personal data.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-display font-bold text-navy mb-2">3. How We Use Information</h2>
            <p>
              We use the information you submit solely to answer your inquiry, prepare requested proposals, conduct consultation calls, and deliver agreed services. We never sell or rent your personal data to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-display font-bold text-navy mb-2">4. Retention &amp; Your Rights</h2>
            <p>
              Enquiry correspondence is retained for up to 24 months after our last contact unless we are in an active client engagement. Depending on your jurisdiction (including the UK, UAE, US, and Pakistan), you may request access to, correction of, or deletion of your personal information at any time by emailing{" "}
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
