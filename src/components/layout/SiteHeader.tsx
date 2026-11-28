import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, ArrowRight, Calendar } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { SERVICE_PILLARS } from "@/data/services";
import { cn } from "@/lib/utils";

const TOP_LINKS = [
  { label: "Home", to: "/", exact: true },
  { label: "Social Media", to: "/social-media-management" },
  { label: "Video Editing", to: "/video-editing" },
  { label: "Web Development", to: "/web-development" },
  { label: "SEO", to: "/seo-digital-marketing", matchPrefix: ["/seo-digital-marketing", "/seo/"] },
  { label: "Portfolio", to: "/portfolio" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function SiteHeader() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeout = useRef<number | null>(null);
  const location = useLocation();

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const isServiceRouteActive =
    location.pathname === "/services" ||
    location.pathname.startsWith("/social-media-management") ||
    location.pathname.startsWith("/video-editing") ||
    location.pathname.startsWith("/web-development") ||
    location.pathname.startsWith("/seo");

  const handleMouseEnter = () => {
    if (closeTimeout.current) window.clearTimeout(closeTimeout.current);
    setServicesOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimeout.current = window.setTimeout(() => setServicesOpen(false), 160);
  };

  const isPathActive = (to: string, exact?: boolean, prefixes?: string[]) => {
    if (exact) return location.pathname === to;
    if (prefixes) return prefixes.some((p) => location.pathname.startsWith(p));
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-200 border-b",
        scrolled
          ? "bg-white/95 backdrop-blur-md border-border shadow-subtle"
          : "bg-white border-border/80"
      )}
    >
      <div className="container-agency">
        <div className="flex items-center justify-between h-[72px] gap-4">
          {/* Brand Logo */}
          <Link to="/" aria-label="NexaVanta Digital Home" className="shrink-0">
            <BrandLogo variant="dark" size="md" />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {/* Home */}
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                cn(
                  "px-2.5 py-2 rounded-md text-[13px] font-medium transition-colors whitespace-nowrap",
                  isActive
                    ? "text-electric bg-electric/[0.07]"
                    : "text-slate-700 hover:text-navy hover:bg-slate-100/80"
                )
              }
            >
              Home
            </NavLink>

            {/* Services Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((v) => !v)}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                className={cn(
                  "inline-flex items-center gap-1 px-2.5 py-2 rounded-md text-[13px] font-medium transition-colors whitespace-nowrap",
                  isServiceRouteActive || servicesOpen
                    ? "text-electric bg-electric/[0.07]"
                    : "text-slate-700 hover:text-navy hover:bg-slate-100/80"
                )}
              >
                Services
                <ChevronDown
                  className={cn("w-3.5 h-3.5 transition-transform duration-200", servicesOpen && "rotate-180")}
                />
              </button>

              {servicesOpen && (
                <div className="fixed left-1/2 -translate-x-1/2 top-[72px] w-[min(1160px,calc(100vw-2rem))] pt-2 z-50">
                  <div className="bg-white rounded-xl border border-border shadow-navy overflow-hidden">
                    <div className="grid grid-cols-4 divide-x divide-border/70 p-6 gap-6">
                      {SERVICE_PILLARS.map((pillar) => (
                        <div key={pillar.id} className="pl-5 first:pl-0 flex flex-col justify-between">
                          <div>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-electric font-semibold">
                              {pillar.eyebrow}
                            </span>
                            <Link
                              to={pillar.path}
                              className="block font-display font-bold text-sm text-navy hover:text-electric transition-colors mt-1 mb-3"
                            >
                              {pillar.title}
                            </Link>
                            <ul className="space-y-1.5">
                              {pillar.subLinks.map((sub) => (
                                <li key={sub.path}>
                                  <Link
                                    to={sub.path}
                                    className={cn(
                                      "block text-xs py-1 transition-colors",
                                      location.pathname === sub.path
                                        ? "text-electric font-semibold"
                                        : "text-slate-600 hover:text-navy"
                                    )}
                                  >
                                    {sub.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <Link
                            to={pillar.path}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-electric hover:text-electric-dark mt-4 pt-3 border-t border-border/60"
                          >
                            Explore overview <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      ))}
                    </div>

                    {/* Dropdown Footer Bar */}
                    <div className="bg-slate-50 border-t border-border px-6 py-3.5 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-6">
                        <Link to="/services" className="font-semibold text-navy hover:text-electric transition-colors">
                          All Services Overview →
                        </Link>
                        <Link to="/pricing" className="text-slate-600 hover:text-navy transition-colors">
                          Pricing &amp; Packages
                        </Link>
                        <Link to="/process" className="text-slate-600 hover:text-navy transition-colors">
                          Our 5-Step Process
                        </Link>
                        <Link to="/faq" className="text-slate-600 hover:text-navy transition-colors">
                          FAQ
                        </Link>
                      </div>
                      <Link
                        to="/book-a-call"
                        className="inline-flex items-center gap-1.5 font-semibold text-electric hover:text-electric-dark"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        Book a Free 30-Min Call
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Remaining Top-Level Links */}
            {TOP_LINKS.slice(1).map((item) => {
              const active = isPathActive(item.to, item.exact, item.matchPrefix);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "px-2.5 py-2 rounded-md text-[13px] font-medium transition-colors whitespace-nowrap",
                    active
                      ? "text-electric bg-electric/[0.07]"
                      : "text-slate-700 hover:text-navy hover:bg-slate-100/80"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 bg-navy hover:bg-navy-800 text-white text-[13px] font-semibold px-4 py-2.5 rounded-lg transition-all shadow-subtle hover:shadow-elevated whitespace-nowrap"
            >
              Start a Project
              <ArrowRight className="w-3.5 h-3.5 text-tealbrand-light" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border text-navy hover:bg-slate-100 transition-colors"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-white max-h-[calc(100vh-72px)] overflow-y-auto shadow-elevated">
          <div className="container-agency py-5 space-y-2">
            <Link
              to="/"
              className={cn(
                "block px-3 py-2.5 rounded-lg text-sm font-medium",
                location.pathname === "/" ? "bg-electric/10 text-electric" : "text-navy hover:bg-slate-100"
              )}
            >
              Home
            </Link>

            {/* Expandable Services */}
            <div className="rounded-lg border border-border/80 overflow-hidden">
              <div className="flex items-center justify-between bg-slate-50/70">
                <Link
                  to="/services"
                  className={cn(
                    "flex-1 px-3 py-2.5 text-sm font-semibold",
                    location.pathname === "/services" ? "text-electric" : "text-navy"
                  )}
                >
                  Services Overview
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileServicesExpanded((v) => !v)}
                  className="px-3 py-2.5 text-slate-600"
                  aria-label="Toggle service subpages"
                >
                  <ChevronDown
                    className={cn("w-4 h-4 transition-transform", mobileServicesExpanded && "rotate-180")}
                  />
                </button>
              </div>
              {mobileServicesExpanded && (
                <div className="p-3 space-y-4 bg-white border-t border-border/60">
                  {SERVICE_PILLARS.map((pillar) => (
                    <div key={pillar.id}>
                      <Link
                        to={pillar.path}
                        className="block text-xs font-display font-bold uppercase tracking-wider text-electric mb-1.5"
                      >
                        {pillar.title}
                      </Link>
                      <div className="pl-2.5 space-y-1 border-l-2 border-slate-200">
                        {pillar.subLinks.map((sub) => (
                          <Link
                            key={sub.path}
                            to={sub.path}
                            className={cn(
                              "block py-1 text-xs",
                              location.pathname === sub.path
                                ? "text-electric font-semibold"
                                : "text-slate-600 hover:text-navy"
                            )}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {TOP_LINKS.slice(1).map((item) => {
              const active = isPathActive(item.to, item.exact, item.matchPrefix);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "block px-3 py-2.5 rounded-lg text-sm font-medium",
                    active ? "bg-electric/10 text-electric" : "text-navy hover:bg-slate-100"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* Additional Agency Pages */}
            <div className="pt-2 border-t border-border grid grid-cols-3 gap-2 text-center">
              <Link to="/pricing" className="px-2 py-2 rounded-md bg-slate-50 text-xs font-medium text-slate-700 hover:text-navy">
                Pricing
              </Link>
              <Link to="/process" className="px-2 py-2 rounded-md bg-slate-50 text-xs font-medium text-slate-700 hover:text-navy">
                Our Process
              </Link>
              <Link to="/faq" className="px-2 py-2 rounded-md bg-slate-50 text-xs font-medium text-slate-700 hover:text-navy">
                FAQ
              </Link>
            </div>

            <div className="pt-3 flex flex-col sm:flex-row gap-2.5">
              <Link
                to="/contact"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-navy text-white text-sm font-semibold px-4 py-3 rounded-lg"
              >
                Start a Project <ArrowRight className="w-4 h-4 text-tealbrand-light" />
              </Link>
              <Link
                to="/book-a-call"
                className="flex-1 inline-flex items-center justify-center gap-2 border border-border bg-white text-navy text-sm font-semibold px-4 py-3 rounded-lg"
              >
                <Calendar className="w-4 h-4 text-electric" /> Book a Free Call
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
