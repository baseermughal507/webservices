import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

export default function NotFound() {
  useSEO({
    title: "Page Not Found",
    description: "The page you requested could not be found on NexaVanta Digital.",
    path: "/404",
  });

  return (
    <section className="section-space">
      <div className="container-agency max-w-2xl text-center py-12 space-y-6">
        <span className="font-mono text-xs uppercase tracking-[0.2em] font-semibold text-electric">
          Error 404
        </span>
        <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-navy">
          Page not found
        </h1>
        <p className="text-slate-600 text-base leading-relaxed">
          The page you are looking for may have moved or does not exist. Explore our services or return to the homepage below.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-navy hover:bg-navy-800 text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 border border-border hover:border-navy text-navy text-sm font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Explore Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
