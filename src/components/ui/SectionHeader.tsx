import { SectionMarker } from "./SectionMarker";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "dark" | "light";
  className?: string;
}

/** Editorial section header pairing architectural marker + mono eyebrow with Archivo display type. */
export function SectionHeader({
  eyebrow,
  title,
  description,
  tone = "dark",
  className = "",
}: SectionHeaderProps) {
  const isLight = tone === "light";

  return (
    <header
      className={`grid gap-6 border-b pb-8 lg:grid-cols-12 lg:items-end ${
        isLight ? "border-black/10" : "border-[var(--rule-subtle)]"
      } ${className}`}
    >
      <div className="space-y-4 lg:col-span-8">
        <div
          className={`flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] uppercase ${
            isLight ? "text-[#52555e]" : "text-ink-secondary"
          }`}
        >
          <SectionMarker />
          <span>{eyebrow}</span>
        </div>
        <h2
          className={`font-display text-[length:var(--text-section)] leading-[1.02] font-semibold ${
            isLight ? "text-[#111216]" : "text-ink-primary"
          }`}
        >
          {title}
        </h2>
      </div>
      {description ? (
        <p
          className={`text-sm leading-relaxed lg:col-span-4 ${
            isLight ? "text-[#4b4e57]" : "text-ink-secondary"
          }`}
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}
