import type { ReactNode } from "react";

type BadgeVariant = "neutral" | "accent" | "status";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: "border-[var(--rule-subtle)] bg-surface text-ink-secondary",
  accent: "border-[var(--accent-vermilion)]/40 bg-[var(--accent-vermilion-muted)] text-ink-primary",
  status: "border-[var(--rule-strong)] bg-elevated text-ink-primary",
};

/** Sharp architectural metadata tag with tabular monospace styling. */
export function Badge({
  children,
  variant = "neutral",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sharp)] border px-2.5 py-1 font-mono text-[11px] tracking-[0.06em] uppercase ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
