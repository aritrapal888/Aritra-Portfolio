/** Restraint-led architectural registration bracket connecting eyebrow labels to the visual system. */
export function SectionMarker({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className={`h-3 w-3 shrink-0 ${className}`}
    >
      <path
        d="M1 9.5V1H9.5"
        stroke="var(--accent-vermilion)"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      <path
        d="M4.5 11H11V4.5"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="1"
        strokeLinecap="square"
      />
    </svg>
  );
}
