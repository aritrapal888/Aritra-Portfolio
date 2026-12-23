import { Film } from "lucide-react";
import type { CreativeWorkItem } from "../../types/portfolio";

interface CreativeMediaSlotProps {
  work: CreativeWorkItem;
  aspectRatio?: "16/9" | "4/3";
  variant?: "stage" | "frame";
  className?: string;
}

const ASPECT_CLASSES = {
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
} as const;

/**
 * Reusable creative video slot for both the homepage preview stage and the /creative gallery.
 * Automatically renders a native HTML5 video player once `work.videoSrc` is supplied,
 * and otherwise displays a clean darkroom placeholder tied to the verified title.
 */
export function CreativeMediaSlot({
  work,
  aspectRatio = "16/9",
  variant = "frame",
  className = "",
}: CreativeMediaSlotProps) {
  const aspectClass = ASPECT_CLASSES[aspectRatio];

  if (work.videoSrc) {
    return (
      <figure
        className={`relative overflow-hidden rounded-[var(--radius-sharp)] border border-white/14 bg-[#070709] ${aspectClass} ${className}`}
      >
        <video
          src={work.videoSrc}
          poster={work.posterSrc}
          controls
          playsInline
          preload="metadata"
          aria-label={work.title}
          className="h-full w-full object-cover"
        />
      </figure>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${work.title} — reserved video preview`}
      className={`group relative overflow-hidden rounded-[var(--radius-sharp)] border border-white/12 bg-[#0b0c10] transition-colors duration-300 hover:border-white/25 ${aspectClass} ${className}`}
    >
      {/* Subtle darkroom exposure gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% 0%, rgba(244,244,242,0.06) 0%, rgba(224,79,51,0.07) 40%, rgba(9,9,11,0.98) 100%)",
        }}
      />

      {/* Film-gate registration ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-vermilion/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-r border-b border-vermilion/70"
      />

      {/* Subtle framing matte lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5 border border-white/[0.06]"
      />

      <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.12em] uppercase">
          <span className="inline-flex items-center gap-2 text-ink-secondary">
            <span aria-hidden="true" className="h-1.5 w-1.5 bg-vermilion" />
            <span>{work.sourceFileName}</span>
          </span>
          {work.fileSize ? (
            <span className="text-ink-muted">{work.fileSize}</span>
          ) : null}
        </div>

        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-sharp)] border border-white/15 bg-surface/90 text-ink-primary transition-colors duration-300 group-hover:border-vermilion/70">
            <Film className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p
              className={`font-display font-semibold tracking-[-0.02em] text-ink-primary ${
                variant === "stage"
                  ? "text-lg sm:text-xl"
                  : "text-base sm:text-lg"
              }`}
            >
              {work.title}
            </p>
            <p className="font-mono text-[10px] tracking-[0.1em] text-ink-muted uppercase">
              Video Preview Space
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.08em] text-ink-muted uppercase">
          <span>16:9 Frame</span>
          <span>Archive Ready</span>
        </div>
      </div>
    </div>
  );
}
