import { useEffect, useRef, useState } from "react";
import { Film } from "lucide-react";
import type { VideoSample } from "@/data/portfolio";

interface VideoCardProps {
  video: VideoSample;
}

function AutoPlayVideoCard({ video }: VideoCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          setShouldLoad(true);
          const v = videoRef.current;
          if (v && v.paused) {
            v.play().catch(() => {});
          }
        } else {
          const v = videoRef.current;
          if (v && !v.paused) {
            v.pause();
          }
        }
      },
      { rootMargin: "200px 0px", threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isVertical = video.aspect === "9:16";

  return (
    <article className="editorial-card overflow-hidden flex flex-col justify-between group">
      <div>
        {/* Always-playing muted loop video — lazy loaded when near viewport */}
        <div
          ref={containerRef}
          className={`relative bg-navy overflow-hidden ${
            isVertical ? "aspect-[9/16] max-h-[460px] mx-auto w-full" : "aspect-video w-full"
          }`}
        >
          <video
            ref={videoRef}
            src={shouldLoad ? video.videoUrl : undefined}
            poster={video.posterUrl}
            autoPlay
            muted
            loop
            playsInline
            preload={shouldLoad ? "auto" : "none"}
            className="w-full h-full object-cover bg-navy"
          >
            Your browser does not support HTML5 video playback.
          </video>

          {/* Subtle top gradient for legible corner badges */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-navy/70 to-transparent" />

          {/* Top badges */}
          <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded bg-navy/80 backdrop-blur-sm border border-white/15 text-[10px] font-mono uppercase tracking-wider text-tealbrand-light">
              {video.formatLabel}
            </span>
            <span className="px-2 py-0.5 rounded bg-navy/80 backdrop-blur-sm text-[10px] font-mono text-white">
              {video.duration}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-electric font-semibold uppercase tracking-wider">
            <Film className="w-3.5 h-3.5" />
            <span>{video.platform}</span>
          </div>
          <h3 className="text-lg font-display font-bold text-navy leading-snug">
            {video.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {video.description}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-2 flex flex-wrap gap-1.5">
        {video.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded bg-slate-100 text-[11px] font-mono text-slate-700"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

interface VideoShowcaseGridProps {
  samples: VideoSample[];
}

export default function VideoShowcaseGrid({ samples }: VideoShowcaseGridProps) {
  if (samples.length === 0) return null;

  const gridCols =
    samples.length === 1
      ? "grid-cols-1 max-w-sm"
      : samples.length === 2
      ? "grid-cols-1 sm:grid-cols-2 max-w-2xl"
      : samples.length === 3
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className={`grid ${gridCols} gap-6`}>
      {samples.map((video) => (
        <AutoPlayVideoCard key={video.id} video={video} />
      ))}
    </div>
  );
}
