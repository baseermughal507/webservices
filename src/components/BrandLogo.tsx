import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function BrandLogo({ variant = "dark", size = "md", className }: BrandLogoProps) {
  const isLight = variant === "light";

  const iconSizes = {
    sm: "w-8 h-8",
    md: "w-9 h-9",
    lg: "w-11 h-11",
  };

  const titleSizes = {
    sm: "text-base",
    md: "text-[1.15rem]",
    lg: "text-2xl",
  };

  const subSizes = {
    sm: "text-[9px]",
    md: "text-[10px]",
    lg: "text-[11px]",
  };

  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      {/* Minimalist architectural N + directional prism monogram */}
      <div
        className={cn(
          iconSizes[size],
          "rounded-lg flex items-center justify-center shrink-0 relative overflow-hidden",
          isLight
            ? "bg-white/10 border border-white/15"
            : "bg-navy border border-navy-700/60 shadow-subtle"
        )}
      >
        <svg viewBox="0 0 36 36" fill="none" className="w-[70%] h-[70%]" aria-hidden="true">
          <path
            d="M7 27V9H12.2L22.5 21.2V9H27.5V27H22.3L12 14.8V27H7Z"
            fill="#FFFFFF"
          />
          <path
            d="M22.5 9H29V15.5L22.5 9Z"
            fill="#1D6FF2"
          />
          <path
            d="M7 27L13.5 27L7 20.5V27Z"
            fill="#14B8A6"
          />
        </svg>
      </div>

      {/* Wordmark: NexaVanta with Digital supporting text */}
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display font-extrabold tracking-tight",
            titleSizes[size],
            isLight ? "text-white" : "text-navy"
          )}
        >
          Nexa<span className={isLight ? "text-electric-light" : "text-electric"}>Vanta</span>
        </span>
        <span
          className={cn(
            "font-mono font-semibold uppercase tracking-[0.26em] mt-1",
            subSizes[size],
            isLight ? "text-slate-300/85" : "text-slate-500"
          )}
        >
          Digital
        </span>
      </div>
    </div>
  );
}
