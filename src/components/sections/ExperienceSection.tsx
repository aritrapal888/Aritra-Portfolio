import {
  ACADEMIC_CREDENTIALS,
  EDUCATION_PRIMARY,
  EXPERIENCE_TIMELINE,
} from "../../data/experience";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";

/**
 * Light-neutral Experience, Education & Activities section (#experience).
 * Separates verified undergraduate + Class XII academic records from collaborative
 * hackathon and challenge participation without claiming awards or placements.
 */
export function ExperienceSection() {
  const participationEntries = EXPERIENCE_TIMELINE.filter(
    (entry) => entry.kind === "hackathon-participation"
  );

  return (
    <Section
      id="experience"
      tone="light"
      ariaLabel="Experience, Education, and Activities"
    >
      <Container className="space-y-12">
        <Reveal>
          <SectionHeader
            tone="light"
            eyebrow="Experience & Education"
            title="Academic foundation and collaborative build sprints."
            description="Verified educational background alongside team hackathon and data-challenge participation."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left 5 columns: Primary Degree Record + Separate Class XII Credential */}
          <div className="min-w-0 space-y-5 lg:sticky lg:top-28 lg:col-span-5">
            <Reveal delay={0.05}>
              <article
                aria-label="Undergraduate education record"
                className="rounded-[var(--radius-sharp)] border border-black/12 bg-white"
              >
                <div className="flex items-center justify-between border-b border-black/10 px-5 py-3 font-mono text-[10px] tracking-[0.14em] text-[#52555e] uppercase">
                  <span>Undergraduate Education</span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 bg-vermilion"
                  />
                </div>

                <div className="border-b border-black/10 px-5 py-5">
                  <h3 className="font-display text-xl leading-snug font-semibold tracking-[-0.02em] text-[#111216]">
                    {EDUCATION_PRIMARY.institution}
                  </h3>
                </div>

                <dl className="divide-y divide-black/10 text-sm">
                  <div className="grid grid-cols-3 gap-3 px-5 py-3.5">
                    <dt className="font-mono text-[11px] tracking-[0.08em] text-[#686b73] uppercase">
                      Degree
                    </dt>
                    <dd className="col-span-2 font-medium text-[#111216]">
                      {EDUCATION_PRIMARY.degree}
                    </dd>
                  </div>

                  <div className="grid grid-cols-3 gap-3 px-5 py-3.5">
                    <dt className="font-mono text-[11px] tracking-[0.08em] text-[#686b73] uppercase">
                      Branch
                    </dt>
                    <dd className="col-span-2 leading-snug font-medium text-[#111216]">
                      {EDUCATION_PRIMARY.branch}
                    </dd>
                  </div>

                  <div className="grid grid-cols-3 gap-3 px-5 py-3.5">
                    <dt className="font-mono text-[11px] tracking-[0.08em] text-[#686b73] uppercase">
                      Duration
                    </dt>
                    <dd className="col-span-2 font-mono text-xs text-[#4b4e57]">
                      {EDUCATION_PRIMARY.duration}
                    </dd>
                  </div>

                  <div className="grid grid-cols-3 gap-3 px-5 py-3.5">
                    <dt className="font-mono text-[11px] tracking-[0.08em] text-[#686b73] uppercase">
                      Status
                    </dt>
                    <dd className="col-span-2 font-mono text-xs text-[#111216]">
                      {EDUCATION_PRIMARY.status}
                    </dd>
                  </div>
                </dl>
              </article>
            </Reveal>

            {/* Separate Prior Academic Detail Block */}
            {ACADEMIC_CREDENTIALS.map((credential) => (
              <Reveal key={credential.id} delay={0.08}>
                <div
                  aria-label="Prior academic record"
                  className="flex items-center justify-between gap-4 rounded-[var(--radius-sharp)] border border-black/12 bg-white px-5 py-4"
                >
                  <div className="space-y-0.5">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#686b73] uppercase">
                      Academic Record
                    </p>
                    <p className="font-display text-base font-semibold text-[#111216]">
                      {credential.label}
                    </p>
                  </div>
                  <div className="border-l-2 border-vermilion pl-4 text-right">
                    <p className="font-display text-xl font-semibold tracking-[-0.02em] text-[#111216]">
                      {credential.value}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Right 7 columns: Verified Hackathon & Challenge Participation Ledger */}
          <div className="min-w-0 lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="rounded-[var(--radius-sharp)] border border-black/12 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 px-6 py-3.5 font-mono text-[10px] tracking-[0.14em] text-[#52555e] uppercase">
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 bg-vermilion"
                    />
                    <span>Activities &amp; Hackathon Participation</span>
                  </span>
                  <span className="text-[#111216]">
                    {participationEntries.length} Events
                  </span>
                </div>

                <ol className="divide-y divide-black/10">
                  {participationEntries.map((entry) => (
                    <li
                      key={entry.id}
                      className="group space-y-3 border-l-[3px] border-l-transparent px-6 py-5 transition-colors hover:border-l-vermilion hover:bg-[#f7f7f5]/55"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.1em] uppercase">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-vermilion">Participant</span>
                          <span className="text-black/20">/</span>
                          <span className="text-[#52555e]">{entry.period}</span>
                        </div>
                        {entry.teamName ? (
                          <span className="border border-black/10 bg-[#f7f7f5] px-2 py-0.5 text-[#4b4e57]">
                            {entry.teamName}
                          </span>
                        ) : null}
                      </div>

                      <div className="space-y-1">
                        <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[#111216] sm:text-xl">
                          {entry.title}
                        </h3>
                        {entry.organizationOrEvent !== entry.title ? (
                          <p className="font-mono text-[11px] text-[#686b73]">
                            {entry.organizationOrEvent}
                          </p>
                        ) : null}
                      </div>

                      <p className="text-sm leading-relaxed text-[#4b4e57]">
                        {entry.summary}
                      </p>

                      {entry.projectBuilt ? (
                        <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-[11px]">
                          <span className="text-[#686b73] uppercase">
                            Project Built:
                          </span>
                          <a
                            href="#projects"
                            className="border-b border-black/20 font-medium text-[#111216] transition-colors hover:border-vermilion hover:text-vermilion"
                          >
                            {entry.projectBuilt}
                          </a>
                        </div>
                      ) : null}
                    </li>
                  ))}
                </ol>

                <div className="border-t border-black/10 bg-[#f7f7f5]/70 px-6 py-3.5">
                  <p className="font-mono text-[11px] leading-relaxed text-[#52555e]">
                    Entries document collaborative hackathon and data-challenge
                    participation; no awards, rankings, or unverified placements
                    are implied.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
