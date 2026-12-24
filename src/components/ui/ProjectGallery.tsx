import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MAX_PROJECT_IMAGES } from "../../data/projects";
import type { ProjectImageSlot } from "../../types/portfolio";
import { MediaPlaceholder } from "./MediaPlaceholder";

interface ProjectGalleryProps {
  images: ProjectImageSlot[];
  demoVideoLabel?: string;
  demoVideoNote?: string;
  /** Opt-in portrait 9:16 framing (used exclusively for Maitri mobile screenshots). */
  portraitMode?: boolean;
}

const GRID_LAYOUTS: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2",
  4: "grid-cols-1 sm:grid-cols-2",
  5: "grid-cols-2 sm:grid-cols-4",
};

function sanitizePublicNote(note?: string): string | undefined {
  if (!note) return undefined;
  return /awaiting supply/i.test(note) ? undefined : note;
}

/**
 * Adaptive 1–5 image gallery supporting supplied screenshots (lazy-loaded with preserved aspect ratio)
 * and 5-slot placeholder previews with Previous/Next and direct slot navigation.
 */
export function ProjectGallery({
  images,
  demoVideoLabel,
  demoVideoNote,
  portraitMode = false,
}: ProjectGalleryProps) {
  const cappedSlots = images.slice(0, MAX_PROJECT_IMAGES);
  const suppliedImages = cappedSlots.filter((slot) => Boolean(slot.src));
  const [activeSlotIndex, setActiveSlotIndex] = useState(0);
  const [activeSuppliedIndex, setActiveSuppliedIndex] = useState(0);

  if (suppliedImages.length > 0) {
    const count = suppliedImages.length;
    const safeSuppliedIndex =
      activeSuppliedIndex >= 0 && activeSuppliedIndex < count
        ? activeSuppliedIndex
        : 0;
    const hasLeadSplit = count === 3 || count === 5;
    const leadImage = hasLeadSplit
      ? suppliedImages[safeSuppliedIndex]
      : null;
    const gridImages = hasLeadSplit
      ? suppliedImages.filter((_, idx) => idx !== safeSuppliedIndex)
      : suppliedImages;

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.1em] text-ink-muted uppercase">
          <span>Project Gallery</span>
          <div className="flex items-center gap-3">
            <span>
              {count} / {MAX_PROJECT_IMAGES} Images
            </span>
            {count > 1 && hasLeadSplit ? (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Previous project image"
                  onClick={() =>
                    setActiveSuppliedIndex((prev) => (prev - 1 + count) % count)
                  }
                  className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--rule-subtle)] bg-canvas text-ink-secondary transition-colors hover:border-[var(--rule-strong)] hover:text-ink-primary"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next project image"
                  onClick={() =>
                    setActiveSuppliedIndex((prev) => (prev + 1) % count)
                  }
                  className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--rule-subtle)] bg-canvas text-ink-secondary transition-colors hover:border-[var(--rule-strong)] hover:text-ink-primary"
                >
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </div>
        </div>

        {leadImage ? (
          portraitMode ? (
            <figure className="overflow-hidden rounded-[var(--radius-sharp)] border border-[var(--rule-subtle)] bg-canvas">
              <div className="flex justify-center bg-canvas px-4 py-4">
                <div className="aspect-[9/16] max-h-[62vh] w-full max-w-[300px] overflow-hidden rounded-[var(--radius-sharp)] border border-[var(--rule-subtle)] bg-canvas">
                  <img
                    src={leadImage.src}
                    alt={leadImage.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
              <figcaption className="border-t border-[var(--rule-subtle)] px-3.5 py-2 font-mono text-[11px] text-ink-secondary">
                {leadImage.label}
              </figcaption>
            </figure>
          ) : (
            <figure className="overflow-hidden rounded-[var(--radius-sharp)] border border-[var(--rule-subtle)] bg-canvas">
              <img
                src={leadImage.src}
                alt={leadImage.alt}
                loading="lazy"
                decoding="async"
                className="aspect-video w-full object-cover"
              />
              <figcaption className="border-t border-[var(--rule-subtle)] px-3.5 py-2 font-mono text-[11px] text-ink-secondary">
                {leadImage.label}
              </figcaption>
            </figure>
          )
        ) : null}

        <div
          className={`grid gap-3 ${GRID_LAYOUTS[count] ?? "grid-cols-1 sm:grid-cols-2"}`}
        >
          {gridImages.map((image) => {
            const targetIndex = suppliedImages.findIndex((s) => s.id === image.id);
            return (
              <figure
                key={image.id}
                className="overflow-hidden rounded-[var(--radius-sharp)] border border-[var(--rule-subtle)] bg-canvas"
              >
                {hasLeadSplit ? (
                  <button
                    type="button"
                    onClick={() => setActiveSuppliedIndex(targetIndex)}
                    aria-label={`Focus ${image.label}`}
                    className="block w-full cursor-pointer text-left"
                  >
                    {portraitMode ? (
                      <div className="flex justify-center bg-canvas px-2 py-2">
                        <img
                          src={image.src}
                          alt={image.alt}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[9/16] max-h-56 w-full object-contain transition-opacity hover:opacity-90"
                        />
                      </div>
                    ) : (
                      <img
                        src={image.src}
                        alt={image.alt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-video w-full object-cover transition-opacity hover:opacity-90"
                      />
                    )}
                  </button>
                ) : (
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className={
                      portraitMode
                        ? "aspect-[9/16] max-h-64 w-full bg-canvas object-contain p-2"
                        : "aspect-video w-full object-cover"
                    }
                  />
                )}
                <figcaption className="border-t border-[var(--rule-subtle)] px-3 py-2 font-mono text-[11px] text-ink-secondary">
                  {image.label}
                </figcaption>
              </figure>
            );
          })}
        </div>

        {demoVideoLabel ? (
          <MediaPlaceholder
            kind="video"
            aspectRatio="16/9"
            label={demoVideoLabel}
            note={sanitizePublicNote(demoVideoNote)}
          />
        ) : null}
      </div>
    );
  }

  const slotCount = cappedSlots.length;
  const safeIndex =
    activeSlotIndex >= 0 && activeSlotIndex < slotCount ? activeSlotIndex : 0;
  const activeSlot = cappedSlots[safeIndex];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.1em] text-ink-muted uppercase">
        <span>Project Gallery</span>
        <div className="flex items-center gap-3">
          <span>
            {safeIndex + 1} / {slotCount} Frames
          </span>
          {slotCount > 1 ? (
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Previous image frame"
                onClick={() =>
                  setActiveSlotIndex(
                    (prev) => (prev - 1 + slotCount) % slotCount
                  )
                }
                className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--rule-subtle)] bg-canvas text-ink-secondary transition-colors hover:border-[var(--rule-strong)] hover:text-ink-primary"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next image frame"
                onClick={() =>
                  setActiveSlotIndex((prev) => (prev + 1) % slotCount)
                }
                className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--rule-subtle)] bg-canvas text-ink-secondary transition-colors hover:border-[var(--rule-strong)] hover:text-ink-primary"
              >
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {activeSlot ? (
        <MediaPlaceholder
          kind="screenshot"
          aspectRatio="16/9"
          label={activeSlot.label}
          note={sanitizePublicNote(activeSlot.note)}
        />
      ) : null}

      {slotCount > 1 ? (
        <div
          role="group"
          aria-label="Project screenshot frames"
          className="grid grid-cols-2 gap-2 sm:grid-cols-5"
        >
          {cappedSlots.map((slot, index) => {
            const isActive = index === safeIndex;
            return (
              <button
                key={slot.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveSlotIndex(index)}
                className={`flex cursor-pointer flex-col justify-between gap-2 rounded-[var(--radius-sharp)] border p-2.5 text-left transition-colors ${
                  isActive
                    ? "border-vermilion bg-elevated text-ink-primary"
                    : "border-[var(--rule-subtle)] bg-canvas/70 text-ink-secondary hover:border-[var(--rule-strong)] hover:text-ink-primary"
                }`}
              >
                <span className="font-mono text-[10px] tracking-[0.1em] text-ink-muted uppercase">
                  0{index + 1}
                </span>
                <span className="line-clamp-2 font-mono text-[11px] leading-snug">
                  {slot.label}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}

      {demoVideoLabel ? (
        <MediaPlaceholder
          kind="video"
          aspectRatio="16/9"
          label={demoVideoLabel}
          note={sanitizePublicNote(demoVideoNote)}
        />
      ) : null}
    </div>
  );
}
