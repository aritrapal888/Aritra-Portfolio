import type { MouseEvent } from "react";
import { ArrowRight, ArrowUpRight, Film } from "lucide-react";
import { CREATIVE_WORKS } from "../../data/creative";
import { LuxuryCarShowroom } from "../three/LuxuryCarShowroom";
import { Container } from "../ui/Container";
import { InstagramIcon } from "../ui/InstagramIcon";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";

interface CreativeWorksSectionProps {
  onNavigate: (to: string) => void;
}

/**
 * Homepage Creative Works section (#creative).
 * Left column hosts the interactive 3D Automobile Exhibition directly alongside
 * the preserved Right column (Independent Creative Track, 8-title Verified Editing Archive,
 * /creative link, Google Drive collection, and Instagram editing link).
 */
export function CreativeWorksSection({
  onNavigate,
}: CreativeWorksSectionProps) {
  const driveCollection = CREATIVE_WORKS.externalCollections.find(
    (c) => c.id === "google-drive"
  );
  const instagramCollection = CREATIVE_WORKS.externalCollections.find(
    (c) => c.id === "instagram-editing"
  );

  const handleExploreClick = (event: MouseEvent<HTMLAnchorElement>) => {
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
    onNavigate(CREATIVE_WORKS.dedicatedRoute);
  };

  return (
    <Section
      id="creative"
      tone="dark"
      ariaLabel="Creative Works and Video Editing"
    >
      <Container className="space-y-12">
        <Reveal>
          <SectionHeader
            tone="dark"
            eyebrow="Creative Works"
            title={CREATIVE_WORKS.homepagePreviewTitle}
            description={CREATIVE_WORKS.homepagePreviewDescription}
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left 7 columns: 3D Automobile Exhibition replacing the old preview area */}
            <div className="min-w-0 lg:col-span-7">
              <LuxuryCarShowroom compact />
            </div>

            {/* Right 5 columns: Preserved Independent Creative Track, 8-title archive, & external links */}
            <div className="flex min-w-0 flex-col justify-between gap-8 lg:col-span-5">
              <div className="space-y-4">
                <div className="border-l-2 border-vermilion pl-4">
                  <p className="font-mono text-[10px] tracking-[0.12em] text-vermilion uppercase">
                    Independent Creative Track
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    This editing archive is separate from my software and AI
                    engineering projects—documenting visual storytelling and
                    editing practice.
                  </p>
                </div>

                {/* Compact 8-title verified ledger */}
                <div className="border border-[var(--rule-subtle)] bg-surface">
                  <div className="flex items-center justify-between border-b border-[var(--rule-subtle)] px-4 py-2.5 font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
                    <span>Verified Editing Archive</span>
                    <span className="text-ink-secondary">
                      {CREATIVE_WORKS.items.length} Works
                    </span>
                  </div>
                  <ul className="divide-y divide-[var(--rule-subtle)]">
                    {CREATIVE_WORKS.items.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <Film
                            className="h-3.5 w-3.5 shrink-0 text-ink-muted"
                            aria-hidden="true"
                          />
                          <span className="truncate font-medium text-ink-primary">
                            {item.title}
                          </span>
                        </div>
                        <span className="shrink-0 font-mono text-[10px] text-ink-muted">
                          {item.fileSize ?? item.sourceFileName}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Primary /creative route + external collection pathways */}
              <div className="space-y-4">
                <a
                  href={CREATIVE_WORKS.dedicatedRoute}
                  onClick={handleExploreClick}
                  className="inline-flex w-full items-center justify-between gap-3 rounded-[var(--radius-sharp)] bg-ink-primary px-5 py-3.5 font-mono text-xs font-medium tracking-[0.08em] text-canvas uppercase transition-colors hover:bg-vermilion hover:text-ink-primary"
                >
                  <span>{CREATIVE_WORKS.exploreCtaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {driveCollection ? (
                    <a
                      href={driveCollection.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-between gap-2 rounded-[var(--radius-sharp)] border border-[var(--rule-strong)] bg-surface px-4 py-2.5 font-mono text-[11px] tracking-[0.06em] text-ink-primary uppercase transition-colors hover:border-vermilion"
                    >
                      <span className="truncate">{driveCollection.label}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-ink-secondary"
                        aria-hidden="true"
                      />
                    </a>
                  ) : null}

                  {instagramCollection ? (
                    <a
                      href={instagramCollection.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-between gap-2 rounded-[var(--radius-sharp)] border border-[var(--rule-strong)] bg-surface px-4 py-2.5 font-mono text-[11px] tracking-[0.06em] text-ink-primary uppercase transition-colors hover:border-vermilion"
                    >
                      <span className="inline-flex min-w-0 items-center gap-2">
                        <InstagramIcon className="h-3.5 w-3.5 shrink-0 text-vermilion" />
                        <span className="truncate">
                          {instagramCollection.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-ink-secondary"
                        aria-hidden="true"
                      />
                    </a>
                  ) : null}
                </div>

                {instagramCollection ? (
                  <p className="font-mono text-[10px] leading-relaxed text-ink-muted">
                    {instagramCollection.accountScopeNote}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
