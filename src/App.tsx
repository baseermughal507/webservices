import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";

import SiteLayout from "@/components/layout/SiteLayout";
import ScrollToTop from "@/components/ScrollToTop";
import HomePage from "@/pages/HomePage";

// Route-level code splitting for faster initial load
const ServicesPage = lazy(() => import("@/pages/ServicesPage"));
const SocialMediaOverviewPage = lazy(() => import("@/pages/SocialMediaOverviewPage"));
const SocialMediaPlatformPage = lazy(() => import("@/pages/SocialMediaPlatformPage"));
const VideoEditingOverviewPage = lazy(() => import("@/pages/VideoEditingOverviewPage"));
const VideoEditingSubPage = lazy(() => import("@/pages/VideoEditingSubPage"));
const WebDevelopmentOverviewPage = lazy(() => import("@/pages/WebDevelopmentOverviewPage"));
const WebDevelopmentSubPage = lazy(() => import("@/pages/WebDevelopmentSubPage"));
const SeoOverviewPage = lazy(() => import("@/pages/SeoOverviewPage"));
const SeoPlatformPage = lazy(() => import("@/pages/SeoPlatformPage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const PortfolioPage = lazy(() => import("@/pages/PortfolioPage"));
const PricingPage = lazy(() => import("@/pages/PricingPage"));
const ProcessPage = lazy(() => import("@/pages/ProcessPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const BookACallPage = lazy(() => import("@/pages/BookACallPage"));
const FAQPage = lazy(() => import("@/pages/FAQPage"));
const PrivacyPage = lazy(() => import("@/pages/PrivacyPage"));
const TermsPage = lazy(() => import("@/pages/TermsPage"));
const NotFound = lazy(() => import("@/pages/NotFound"));

const queryClient = new QueryClient();

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-background">
      <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
        <span className="w-2.5 h-2.5 rounded-full bg-electric animate-pulse" />
        <span>Loading page...</span>
      </div>
    </div>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <SiteLayout>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              {/* Core Pages */}
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />

              {/* Social Media Management */}
              <Route path="/social-media-management" element={<SocialMediaOverviewPage />} />
              <Route path="/social-media-management/:platform" element={<SocialMediaPlatformPage />} />

              {/* Video Editing & Content Creation */}
              <Route path="/video-editing" element={<VideoEditingOverviewPage />} />
              <Route path="/video-editing/:type" element={<VideoEditingSubPage />} />

              {/* Web Development & Digital Solutions */}
              <Route path="/web-development" element={<WebDevelopmentOverviewPage />} />
              <Route path="/web-development/:slug" element={<WebDevelopmentSubPage />} />

              {/* SEO & Digital Marketing */}
              <Route path="/seo-digital-marketing" element={<SeoOverviewPage />} />
              <Route path="/seo/:platform" element={<SeoPlatformPage />} />

              {/* Agency Pages */}
              <Route path="/about" element={<AboutPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/process" element={<ProcessPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/book-a-call" element={<BookACallPage />} />
              <Route path="/faq" element={<FAQPage />} />

              {/* Legal */}
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />

              {/* Catch-all 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </SiteLayout>
      </BrowserRouter>
    </TooltipProvider>
    <Analytics />
  </QueryClientProvider>
);

export default App;
