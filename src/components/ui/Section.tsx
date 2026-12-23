import type { ReactNode } from "react";

type SectionTone = "dark" | "light";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  divider?: boolean;
  tone?: SectionTone;
  ariaLabel?: string;
}

/** Semantic page section with fixed-navbar offset, consistent vertical rhythm, and dark/light tone support. */
export function Section({
  id,
  children,
  className = "",
  divider = true,
  tone = "dark",
  ariaLabel,
}: SectionProps) {
  const toneClasses =
    tone === "light"
      ? "bg-[#f7f7f5] text-[#111216] border-t border-black/10"
      : `bg-canvas text-ink-primary ${divider ? "hairline-divider" : ""}`;

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`relative scroll-mt-20 py-[var(--section-py)] ${toneClasses} ${className}`}
    >
      {children}
    </section>
  );
}
