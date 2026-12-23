import type { ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}

/** Architectural surface plane supporting dark studio or clean light neutral sections. */
export function SpotlightCard({
  children,
  tone = "dark",
  className = "",
}: SpotlightCardProps) {
  const isLight = tone === "light";

  return (
    <div
      className={`group relative overflow-hidden rounded-[var(--radius-sharp)] transition-colors duration-300 ${
        isLight
          ? "border border-black/10 bg-white shadow-[0_14px_34px_-18px_rgba(12,13,18,0.12)] hover:border-black/25"
          : "architectural-plane hover:border-[var(--rule-strong)]"
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100 ${
          isLight ? "via-black/15" : "via-white/20"
        }`}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
