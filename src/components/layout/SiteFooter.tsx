import { Link } from "react-router-dom";
import { Mail, Phone, Clock, ArrowUpRight } from "lucide-react";
import { FaWhatsapp, FaLinkedinIn } from "react-icons/fa";
import BrandLogo from "@/components/BrandLogo";
import { AGENCY } from "@/data/business";

export default function SiteFooter() {
  return (
    <footer className="bg-navy text-slate-300 border-t border-navy-700/80">
      <div className="container-agency py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Contact Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="NexaVanta Digital Home">
              <BrandLogo variant="light" size="md" />
            </Link>
            <p className="text-sm text-slate-300/90 leading-relaxed max-w-sm">
              {AGENCY.tagline} Full-service digital agency helping businesses and creators build websites, manage social media, produce engaging video content, and grow discoverability through platform-specific SEO.
            </p>

            <div className="space-y-2.5 text-xs text-slate-300 pt-1">
              <a
                href={AGENCY.contact.phoneHref}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-tealbrand-light shrink-0" />
                <span>{AGENCY.contact.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${AGENCY.contact.email}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-tealbrand-light shrink-0" />
                <span>{AGENCY.contact.email}</span>
              </a>
              <a
                href={AGENCY.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <FaWhatsapp className="w-4 h-4 text-tealbrand-light shrink-0" />
                <span>WhatsApp: {AGENCY.contact.whatsappDisplay}</span>
              </a>
              <div className="flex items-center gap-2.5 text-slate-400">
                <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{AGENCY.workingHours}</span>
              </div>
            </div>

            {/* Verified Contact & Social Links */}
            <div className="flex items-center gap-2.5 pt-2">
              {[
                { label: "WhatsApp", href: AGENCY.contact.whatsappUrl, icon: FaWhatsapp },
                { label: "LinkedIn", href: AGENCY.socials.linkedin, icon: FaLinkedinIn },
                { label: "Email", href: `mailto:${AGENCY.contact.email}`, icon: Mail },
                { label: "Phone", href: AGENCY.contact.phoneHref, icon: Phone },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-electric hover:bg-electric/20 transition-colors"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services Column 1: Social & Video */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-display font-semibold text-white text-sm mb-3.5">Social Media Management</h3>
              <ul className="space-y-2 text-xs">
                <li><Link to="/social-media-management" className="hover:text-white transition-colors">Social Media Overview</Link></li>
                <li><Link to="/social-media-management/youtube" className="hover:text-white transition-colors">YouTube Management</Link></li>
                <li><Link to="/social-media-management/tiktok" className="hover:text-white transition-colors">TikTok Management</Link></li>
                <li><Link to="/social-media-management/instagram" className="hover:text-white transition-colors">Instagram Management</Link></li>
                <li><Link to="/social-media-management/facebook" className="hover:text-white transition-colors">Facebook Management</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-display font-semibold text-white text-sm mb-3.5">Video &amp; Content</h3>
              <ul className="space-y-2 text-xs">
                <li><Link to="/video-editing" className="hover:text-white transition-colors">Video Editing Overview</Link></li>
                <li><Link to="/video-editing/youtube" className="hover:text-white transition-colors">YouTube Video Editing</Link></li>
                <li><Link to="/video-editing/short-form" className="hover:text-white transition-colors">Short-Form (Reels / TikTok)</Link></li>
                <li><Link to="/video-editing/social-media" className="hover:text-white transition-colors">Social Graphics &amp; Copy</Link></li>
              </ul>
            </div>
          </div>

          {/* Services Column 2: Web & SEO */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-display font-semibold text-white text-sm mb-3.5">Web &amp; Digital Solutions</h3>
              <ul className="space-y-2 text-xs">
                <li><Link to="/web-development" className="hover:text-white transition-colors">Web Development Overview</Link></li>
                <li><Link to="/web-development/business-websites" className="hover:text-white transition-colors">Business Websites</Link></li>
                <li><Link to="/web-development/ecommerce" className="hover:text-white transition-colors">E-Commerce Stores</Link></li>
                <li><Link to="/web-development/custom-software" className="hover:text-white transition-colors">Custom Software &amp; Portals</Link></li>
                <li><Link to="/web-development/website-redesign" className="hover:text-white transition-colors">Website Redesign &amp; Care</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-display font-semibold text-white text-sm mb-3.5">Platform SEO</h3>
              <ul className="space-y-2 text-xs">
                <li><Link to="/seo-digital-marketing" className="hover:text-white transition-colors">SEO Overview</Link></li>
                <li><Link to="/seo/website-seo" className="hover:text-white transition-colors">Website SEO</Link></li>
                <li><Link to="/seo/youtube-seo" className="hover:text-white transition-colors">YouTube SEO</Link></li>
                <li><Link to="/seo/instagram-seo" className="hover:text-white transition-colors">Instagram SEO</Link></li>
                <li><Link to="/seo/tiktok-seo" className="hover:text-white transition-colors">TikTok SEO</Link></li>
              </ul>
            </div>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="font-display font-semibold text-white text-sm mb-3.5">Agency</h3>
              <ul className="space-y-2 text-xs">
                <li><Link to="/services" className="hover:text-white transition-colors">All Services</Link></li>
                <li><Link to="/portfolio" className="hover:text-white transition-colors">Portfolio</Link></li>
                <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link to="/process" className="hover:text-white transition-colors">Our Process</Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li>
                  <Link
                    to="/book-a-call"
                    className="inline-flex items-center gap-1 text-tealbrand-light hover:text-white font-medium transition-colors pt-1"
                  >
                    Book a Free Call <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="container-agency py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} {AGENCY.brandName}. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
