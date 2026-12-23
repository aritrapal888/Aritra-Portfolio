import { useState } from "react";
import { SKILL_GROUPS } from "../../data/skills";
import type { SkillDomainId } from "../../types/portfolio";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";

type DomainFilter = "all" | SkillDomainId;

/**
 * Editorial Technical Skills section (#skills).
 * Presents all six verified SKILL_GROUPS in a light-neutral architectural specification
 * ledger paired with an interactive domain selector rail.
 */
export function SkillsSection() {
  const [selectedDomain, setSelectedDomain] = useState<DomainFilter>("all");

  const visibleGroups =
    selectedDomain === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === selectedDomain);

  const totalUniqueCount = new Set(SKILL_GROUPS.flatMap((g) => g.items)).size;

  return (
    <Section
      id="skills"
      tone="light"
      ariaLabel="Technical Skills"
      className="!bg-white"
    >
      <Container className="space-y-14">
        <Reveal>
          <SectionHeader
            tone="light"
            eyebrow="Technical Skills"
            title="Capabilities across systems, applied AI, and visual craft."
            description="Technologies and tools drawn directly from documented coursework, hackathon builds, and ongoing exploration."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 4 columns: Sticky architectural domain index & summary */}
          <div className="min-w-0 lg:col-span-4">
            <Reveal delay={0.05} className="space-y-6 lg:sticky lg:top-28">
              <div className="flex items-center justify-between border-b border-black/10 pb-3 font-mono text-[11px] tracking-[0.12em] text-[#52555e] uppercase">
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="h-1.5 w-1.5 bg-vermilion" />
                  <span>Domains</span>
                </span>
                <span className="text-[#111216]">
                  <span className="text-vermilion">{totalUniqueCount}</span> Tools &amp; Languages
                </span>
              </div>

              <div
                role="group"
                aria-label="Filter technical skill domains"
                className="flex flex-wrap gap-2 lg:flex-col lg:gap-0 lg:divide-y lg:divide-black/10 lg:border-b lg:border-black/10"
              >
                <button
                  type="button"
                  aria-pressed={selectedDomain === "all"}
                  onClick={() => setSelectedDomain("all")}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-[var(--radius-sharp)] border px-3.5 py-2.5 text-left text-xs transition-colors focus-visible:outline-vermilion lg:rounded-none lg:border-0 lg:border-l-[3px] lg:px-3.5 lg:py-3.5 ${
                    selectedDomain === "all"
                      ? "border-vermilion bg-[#f7f7f5] font-medium text-[#111216] lg:border-l-vermilion lg:bg-[#f7f7f5]"
                      : "border-black/12 bg-white text-[#4b4e57] hover:border-vermilion/40 hover:bg-[#f7f7f5]/70 hover:text-[#111216] lg:border-l-transparent"
                  }`}
                >
                  <span className="font-mono tracking-[0.06em] uppercase">
                    All Domains
                  </span>
                  <span
                    className={`font-mono text-[11px] ${
                      selectedDomain === "all" ? "text-vermilion" : "text-[#686b73]"
                    }`}
                  >
                    {SKILL_GROUPS.length}
                  </span>
                </button>

                {SKILL_GROUPS.map((group) => {
                  const isActive = selectedDomain === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() =>
                        setSelectedDomain((prev) =>
                          prev === group.id ? "all" : group.id
                        )
                      }
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-[var(--radius-sharp)] border px-3.5 py-2.5 text-left text-xs transition-colors focus-visible:outline-vermilion lg:rounded-none lg:border-0 lg:border-l-[3px] lg:px-3.5 lg:py-3.5 ${
                        isActive
                          ? "border-vermilion bg-[#f7f7f5] font-medium text-[#111216] lg:border-l-vermilion lg:bg-[#f7f7f5]"
                          : "border-black/12 bg-white text-[#4b4e57] hover:border-vermilion/40 hover:bg-[#f7f7f5]/70 hover:text-[#111216] lg:border-l-transparent"
                      }`}
                    >
                      <span className="leading-snug">{group.title}</span>
                      <span
                        className={`shrink-0 font-mono text-[11px] ${
                          isActive ? "text-vermilion" : "text-[#686b73]"
                        }`}
                      >
                        {group.items.length}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Right 8 columns: Interconnected architectural specification ledger */}
          <div className="min-w-0 lg:col-span-8">
            <Reveal delay={0.08}>
              <div className="divide-y divide-black/10 border-y border-black/10">
                {visibleGroups.map((group) => (
                  <article
                    key={group.id}
                    className="group grid gap-6 py-8 transition-colors sm:py-10 md:grid-cols-12 md:gap-8"
                  >
                    {/* Domain title & applied context */}
                    <div className="space-y-3 md:col-span-5">
                      <div className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 bg-vermilion transition-transform duration-200 group-hover:scale-125"
                        />
                        <span className="font-mono text-[10px] tracking-[0.14em] text-[#686b73] transition-colors group-hover:text-vermilion uppercase">
                          {group.items.length} Capabilities
                        </span>
                      </div>
                      <h3 className="font-display text-xl leading-snug font-semibold text-[#111216] sm:text-2xl">
                        {group.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#4b4e57]">
                        {group.context}
                      </p>
                    </div>

                    {/* Crisp hairline-delimited capability specimen grid (no pill clutter or fake bars) */}
                    <div className="md:col-span-7">
                      <ul
                        aria-label={`${group.title} technologies`}
                        className="grid grid-cols-1 gap-x-6 border-t border-black/10 sm:grid-cols-2 md:border-t-0"
                      >
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-center justify-between gap-3 border-b border-black/8 py-2.5 text-sm text-[#111216] transition-colors group-hover:border-black/14"
                          >
                            <span className="font-medium">{item}</span>
                            <span
                              aria-hidden="true"
                              className="h-1 w-1 shrink-0 bg-black/25 transition-colors duration-200 group-hover:bg-vermilion"
                            />
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
