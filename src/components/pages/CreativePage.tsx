import type { MouseEvent } from "react";
import { ArrowLeft, ArrowUpRight, Film } from "lucide-react";
import { CREATIVE_WORKS } from "../../data/creative";
import { Container } from "../ui/Container";
import { CreativeMediaSlot } from "../ui/CreativeMediaSlot";
import { InstagramIcon } from "../ui/InstagramIcon";
import { LuxuryCarShowroom } from "../three/LuxuryCarShowroom";
import { Reveal } from "../ui/Reveal";
import { SectionMarker } from "../ui/SectionMarker";

interface CreativePageProps {
  onNavigate: (to: string) => void;
}

/**
 * Dedicated /creative darkroom page showcasing all eight verified editing works,
 * independent from software development projects, with external collection links.
 */
export function CreativePage({ onNavigate }: CreativePageProps) {
  const driveCollection = CREATIVE_WORKS.externalCollections.find(
    (c) => c.id === "google-drive"
  );
  const instagramCollection = CREATIVE_WORKS.externalCollections.find(
    (c) => c.id === "instagram-editing"
  );

  const handleReturnHome = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    onNavigate("/");
  };

  return (
    <div className="bg-canvas pt-28 pb-[var(--section-py)] text-ink-primary sm:pt-32">
      <Container className="space-y-14">
        {/* Top Return Link + Darkroom Header */}
        <Reveal>
          <div className="space-y-8 border-b border-[var(--rule-subtle)] pb-10">
            <a
              href="/"
              onClick={handleReturnHome}
              className="inline-flex items-center gap-2 border border-[var(--rule-subtle)] bg-surface px-3.5 py-2 font-mono text-[11px] tracking-[0.08em] text-ink-secondary uppercase transition-colors hover:border-vermilion hover:text-ink-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </a>

            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="space-y-4 lg:col-span-7">
                <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] text-ink-secondary uppercase">
                  <SectionMarker />
                  <span>Creative Archive · Video Editing</span>
                </div>
                <h1 className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-ink-primary">
                  Creative Works &amp; Video Editing.
                </h1>
              </div>

              <div className="space-y-3 lg:col-span-5">
                <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
                  Alongside software engineering and AI exploration, I enjoy
                  creative video editing—experimenting with visual storytelling,
                  cuts, and pacing. This space documents my editing work
                  independently from my engineering portfolio.
                </p>
                <p className="font-mono text-[11px] leading-relaxed text-ink-muted">
                  {CREATIVE_WORKS.galleryNote}
                </p>
              </div>
            </div>

            {/* External Collections Bar */}
            <div className="flex flex-col gap-4 border-t border-[var(--rule-subtle)] pt-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                {driveCollection ? (
                  <a
                    href={driveCollection.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-[var(--radius-sharp)] bg-ink-primary px-4 py-2.5 font-mono text-xs font-medium tracking-[0.08em] text-canvas uppercase transition-colors hover:bg-vermilion hover:text-ink-primary"
                  >
                    <span>{driveCollection.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}

                {instagramCollection ? (
                  <a
                    href={instagramCollection.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-[var(--radius-sharp)] border border-[var(--rule-strong)] bg-surface px-4 py-2.5 font-mono text-xs tracking-[0.08em] text-ink-primary uppercase transition-colors hover:border-vermilion"
                  >
                    <InstagramIcon className="h-3.5 w-3.5 text-vermilion" />
                    <span>{instagramCollection.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-ink-secondary"
                      aria-hidden="true"
                    />
                  </a>
                ) : null}
              </div>

              {instagramCollection ? (
                <p className="font-mono text-[11px] text-ink-muted">
                  {instagramCollection.accountScopeNote}
                </p>
              ) : null}
            </div>
          </div>
        </Reveal>

        {/* Interactive 3D Luxury Automotive Showroom */}
        <Reveal delay={0.04}>
          <section aria-label="3D Luxury Automotive Showroom" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.12em] text-ink-secondary uppercase">
                <span aria-hidden="true" className="h-1.5 w-1.5 bg-vermilion" />
                <span>Automotive Design Showcase</span>
              </div>
              <span className="font-mono text-[11px] text-ink-muted">
                7 Curated Vehicles · Drag to Orbit
              </span>
            </div>
            <LuxuryCarShowroom />
          </section>
        </Reveal>

        {/* All Eight Verified Video Editing Slots */}
        <section aria-label="Verified editing works gallery" className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.12em] text-ink-secondary uppercase">
              <Film className="h-3.5 w-3.5 text-vermilion" aria-hidden="true" />
              <span>Archive Collection ({CREATIVE_WORKS.items.length} Works)</span>
            </div>
            <span className="font-mono text-[11px] text-ink-muted uppercase">
              Individual Placeholder Frames
            </span>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {CREATIVE_WORKS.items.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-[var(--radius-sharp)] border border-[var(--rule-subtle)] bg-surface"
              >
                <div className="p-3 pb-0">
                  <CreativeMediaSlot
                    work={item}
                    variant="frame"
                    aspectRatio="16/9"
                  />
                </div>

                <div className="space-y-3 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink-primary sm:text-xl">
                        {item.title}
                      </h2>
                      <p className="font-mono text-[11px] text-ink-muted">
                        {item.sourceFileName}
                        {item.fileSize ? ` · ${item.fileSize}` : ""}
                      </p>
                    </div>

                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${item.title} in Google Drive collection`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-[var(--radius-sharp)] border border-[var(--rule-subtle)] px-3 py-1.5 font-mono text-[10px] tracking-[0.08em] text-ink-secondary uppercase transition-colors hover:border-vermilion hover:text-ink-primary"
                    >
                      <span>Drive</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>

                  {item.metadataConfirmed && item.description ? (
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  ) : null}

                  {item.metadataConfirmed &&
                  (item.editingCategory || item.editingStyle) ? (
                    <div className="flex flex-wrap gap-2 border-t border-[var(--rule-subtle)] pt-3 font-mono text-[10px] text-ink-muted uppercase">
                      {item.editingCategory ? (
                        <span className="border border-[var(--rule-subtle)] px-2 py-0.5">
                          {item.editingCategory}
                        </span>
                      ) : null}
                      {item.editingStyle ? (
                        <span className="border border-[var(--rule-subtle)] px-2 py-0.5">
                          {item.editingStyle}
                        </span>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Bottom Return & External Links */}
        <Reveal delay={0.05}>
          <div className="flex flex-col justify-between gap-6 border-t border-[var(--rule-subtle)] pt-8 sm:flex-row sm:items-center">
            <a
              href="/"
              onClick={handleReturnHome}
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.08em] text-ink-primary uppercase transition-colors hover:text-vermilion"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Return to Main Portfolio</span>
            </a>

            <div className="flex flex-wrap items-center gap-4">
              {driveCollection ? (
                <a
                  href={driveCollection.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] text-ink-secondary uppercase transition-colors hover:text-ink-primary"
                >
                  <span>{driveCollection.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
              {instagramCollection ? (
                <a
                  href={instagramCollection.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] text-ink-secondary uppercase transition-colors hover:text-ink-primary"
                >
                  <InstagramIcon className="h-3.5 w-3.5 text-vermilion" />
                  <span>{instagramCollection.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        </Reveal>
      </Container>
    </div>
  );
}
