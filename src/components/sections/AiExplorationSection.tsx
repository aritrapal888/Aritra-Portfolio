import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { AI_EXPLORATION } from "../../data/aiExploration";
import type { AiExplorationDimension } from "../../types/portfolio";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";

type DimensionFilter = "all" | AiExplorationDimension;

const INSPECTOR_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Interactive AI Exploration / AI Lab section (#ai-exploration).
 * Organizes verified exploration tracks across AI models, coding agents,
 * and prompt-driven workflows in a two-column architectural workbench.
 */
export function AiExplorationSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [selectedDimension, setSelectedDimension] =
    useState<DimensionFilter>("all");
  const [selectedAreaId, setSelectedAreaId] = useState<string>(
    AI_EXPLORATION.areas[0]?.id ?? ""
  );

  const dimensionMap = useMemo(
    () => new Map(AI_EXPLORATION.dimensions.map((dim) => [dim.id, dim])),
    []
  );

  const visibleAreas = useMemo(
    () =>
      selectedDimension === "all"
        ? AI_EXPLORATION.areas
        : AI_EXPLORATION.areas.filter(
            (area) => area.dimension === selectedDimension
          ),
    [selectedDimension]
  );

  const activeArea =
    visibleAreas.find((area) => area.id === selectedAreaId) ??
    visibleAreas[0] ??
    AI_EXPLORATION.areas[0];

  const activeDimensionInfo = activeArea
    ? dimensionMap.get(activeArea.dimension)
    : undefined;

  const selectedFilterMeta =
    selectedDimension === "all" ? undefined : dimensionMap.get(selectedDimension);

  const handleSelectDimension = (nextDimension: DimensionFilter) => {
    setSelectedDimension(nextDimension);
    const matching =
      nextDimension === "all"
        ? AI_EXPLORATION.areas
        : AI_EXPLORATION.areas.filter((a) => a.dimension === nextDimension);
    if (matching.length > 0 && !matching.some((a) => a.id === selectedAreaId)) {
      setSelectedAreaId(matching[0].id);
    }
  };

  return (
    <Section
      id="ai-exploration"
      tone="light"
      ariaLabel="AI Exploration and AI Lab"
      className="!bg-white"
    >
      <Container className="space-y-12">
        <Reveal>
          <SectionHeader
            tone="light"
            eyebrow="AI Lab"
            title="Exploring AI models, coding agents, and prompt workflows."
            description="Independent learning alongside coursework—studying how models reason, how coding agents operate in repositories, and where human engineering judgement stays central."
          />
        </Reveal>

        {/* Dimension Lens Filter Strip */}
        <Reveal delay={0.04}>
          <div className="flex flex-col gap-4 border-b border-black/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter AI exploration tracks by focus"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                aria-pressed={selectedDimension === "all"}
                onClick={() => handleSelectDimension("all")}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-[var(--radius-sharp)] border px-3.5 py-2 font-mono text-[11px] tracking-[0.06em] uppercase transition-colors focus-visible:outline-vermilion ${
                  selectedDimension === "all"
                    ? "border-[#111216] bg-[#111216] text-[#f4f4f2]"
                    : "border-black/12 bg-[#f7f7f5] text-[#4b4e57] hover:border-vermilion/60 hover:text-[#111216]"
                }`}
              >
                <span>All Tracks</span>
                <span
                  className={
                    selectedDimension === "all"
                      ? "text-vermilion"
                      : "text-[#686b73]"
                  }
                >
                  {AI_EXPLORATION.areas.length}
                </span>
              </button>

              {AI_EXPLORATION.dimensions.map((dimension) => {
                const count = AI_EXPLORATION.areas.filter(
                  (area) => area.dimension === dimension.id
                ).length;
                const isActive = selectedDimension === dimension.id;

                return (
                  <button
                    key={dimension.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectDimension(dimension.id)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-[var(--radius-sharp)] border px-3.5 py-2 font-mono text-[11px] tracking-[0.06em] uppercase transition-colors focus-visible:outline-vermilion ${
                      isActive
                        ? "border-[#111216] bg-[#111216] text-[#f4f4f2]"
                        : "border-black/12 bg-[#f7f7f5] text-[#4b4e57] hover:border-vermilion/60 hover:text-[#111216]"
                    }`}
                  >
                    <span>{dimension.label}</span>
                    <span className={isActive ? "text-vermilion" : "text-[#686b73]"}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="max-w-md text-xs leading-relaxed text-[#52555e] lg:text-right">
              {selectedFilterMeta
                ? selectedFilterMeta.roleDescription
                : "Select any track below to inspect the core question, tools, and concepts under study."}
            </p>
          </div>
        </Reveal>

        {/* Two-Column Lab Workbench: Track Ledger + Obsidian Specimen Inspector */}
        <Reveal delay={0.07}>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* Left 5 columns: Track Selector Index */}
            <div
              role="region"
              aria-label="Exploration track selector"
              className="min-w-0 divide-y divide-black/10 border-y border-black/10 lg:col-span-5"
            >
              {visibleAreas.map((area) => {
                const isSelected = activeArea?.id === area.id;
                const dimLabel = dimensionMap.get(area.dimension)?.label ?? "";

                return (
                  <button
                    key={area.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedAreaId(area.id)}
                    className={`group flex w-full cursor-pointer items-start justify-between gap-4 border-l-[3px] px-4 py-4 text-left transition-colors focus-visible:outline-vermilion ${
                      isSelected
                        ? "border-l-vermilion bg-[#f7f7f5]"
                        : "border-l-transparent bg-white hover:border-l-vermilion/45 hover:bg-[#f7f7f5]/60"
                    }`}
                  >
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.1em] uppercase">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 shrink-0 transition-colors ${
                            isSelected
                              ? "bg-vermilion"
                              : "bg-black/20 group-hover:bg-vermilion/70"
                          }`}
                        />
                        <span
                          className={
                            isSelected ? "text-vermilion" : "text-[#686b73]"
                          }
                        >
                          {dimLabel}
                        </span>
                        <span className="text-black/20">/</span>
                        <span className="text-[#52555e]">{area.focusTag}</span>
                      </div>

                      <h3 className="font-display text-base font-semibold tracking-[-0.02em] text-[#111216] sm:text-lg">
                        {area.title}
                      </h3>

                      <p className="truncate font-mono text-[11px] text-[#52555e]">
                        {area.ecosystems.join(" · ")}
                      </p>
                    </div>

                    <ArrowRight
                      className={`mt-1 h-4 w-4 shrink-0 transition-transform ${
                        isSelected
                          ? "translate-x-0.5 text-vermilion"
                          : "text-black/30 group-hover:translate-x-0.5 group-hover:text-[#111216]"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Right 7 columns: Obsidian Specimen Inspector */}
            {activeArea ? (
              <div className="min-w-0 lg:sticky lg:top-28 lg:col-span-7">
                <div className="relative rounded-[4px] border border-black/15 bg-[#0b0c10] p-2 text-ink-primary shadow-[0_24px_60px_-20px_rgba(9,9,11,0.45)]">
                  {/* Corner registration ticks matching architectural portfolio identity */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t border-l border-vermilion/85"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-1.5 bottom-1.5 h-2.5 w-2.5 border-r border-b border-vermilion/85"
                  />

                  <div className="rounded-[2px] border border-white/12 bg-[#111218]">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.article
                        key={activeArea.id}
                        aria-live="polite"
                        initial={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 6 }
                        }
                        animate={
                          prefersReducedMotion
                            ? { opacity: 1, transition: { duration: 0.12 } }
                            : {
                                opacity: 1,
                                y: 0,
                                transition: { duration: 0.2, ease: INSPECTOR_EASE },
                              }
                        }
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0, transition: { duration: 0.08 } }
                            : {
                                opacity: 0,
                                y: -4,
                                transition: { duration: 0.12, ease: INSPECTOR_EASE },
                              }
                        }
                        className="divide-y divide-white/10"
                      >
                        {/* Top Inspector Metadata Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
                          <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.12em] uppercase">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 bg-vermilion"
                            />
                            <span className="text-ink-primary">
                              {activeDimensionInfo?.label ?? "Exploration Track"}
                            </span>
                          </div>
                          <span className="rounded-[2px] border border-white/12 bg-surface px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em] text-ink-secondary uppercase">
                            {activeArea.focusTag}
                          </span>
                        </div>

                        {/* Title + Question Under Study */}
                        <div className="space-y-5 px-6 py-6 sm:px-7">
                          <h3 className="font-display text-2xl leading-[1.12] font-semibold tracking-[-0.03em] text-ink-primary sm:text-[1.75rem]">
                            {activeArea.title}
                          </h3>

                          <div className="border-l-2 border-vermilion pl-4">
                            <p className="font-mono text-[10px] tracking-[0.12em] text-vermilion uppercase">
                              Question Under Study
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-ink-primary sm:text-[15px]">
                              {activeArea.question}
                            </p>
                          </div>

                          <p className="text-sm leading-relaxed text-ink-secondary">
                            {activeArea.summary}
                          </p>
                        </div>

                        {/* Ecosystems Explored + Study Concepts */}
                        <div className="grid divide-y divide-white/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                          <div className="space-y-2.5 px-6 py-5">
                            <p className="font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
                              Ecosystems &amp; Tools
                            </p>
                            <ul className="flex flex-wrap gap-1.5">
                              {activeArea.ecosystems.map((item) => (
                                <li
                                  key={item}
                                  className="rounded-[2px] border border-white/14 bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-primary"
                                >
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="space-y-2.5 px-6 py-5">
                            <p className="font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
                              Focus Areas
                            </p>
                            <ul className="space-y-1.5 text-xs text-ink-secondary">
                              {activeArea.relatedContext.map((concept) => (
                                <li
                                  key={concept}
                                  className="flex items-start gap-2"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-1.5 h-1 w-1 shrink-0 bg-vermilion"
                                  />
                                  <span>{concept}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Boundary Framing Footer */}
                        <div className="bg-canvas/60 px-6 py-3.5">
                          <p className="text-[11px] leading-relaxed text-ink-muted">
                            {AI_EXPLORATION.framingNote}
                          </p>
                        </div>
                      </motion.article>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </Reveal>

        {/* Three-Column Taxonomy Summary Matrix */}
        <Reveal delay={0.1}>
          <div className="grid gap-px border border-black/10 bg-black/10 md:grid-cols-3">
            {AI_EXPLORATION.dimensions.map((dimension) => {
              const matchingTracks = AI_EXPLORATION.areas.filter(
                (a) => a.dimension === dimension.id
              );
              const isHighlighted = selectedDimension === dimension.id;

              return (
                <div
                  key={dimension.id}
                  className={`flex flex-col justify-between gap-4 p-6 transition-colors ${
                    isHighlighted ? "bg-[#f7f7f5]" : "bg-white"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-[0.12em] text-vermilion uppercase">
                        {dimension.label}
                      </span>
                      <span className="font-mono text-[10px] text-[#686b73] uppercase">
                        {matchingTracks.length}{" "}
                        {matchingTracks.length === 1 ? "Track" : "Tracks"}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#4b4e57]">
                      {dimension.roleDescription}
                    </p>
                  </div>

                  <p className="border-t border-black/10 pt-3 font-mono text-[11px] text-[#111216]">
                    {matchingTracks.map((t) => t.title).join(" · ")}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
