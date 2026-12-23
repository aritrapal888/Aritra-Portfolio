import { SITE_META } from "../../data/site";
import { Container } from "../ui/Container";
import { MediaPlaceholder } from "../ui/MediaPlaceholder";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";
import { SpotlightCard } from "../ui/SpotlightCard";

interface InterestItem {
  title: string;
  description: string;
}

const INTERESTS: InterestItem[] = [
  {
    title: "Problem-solving",
    description:
      "Exploring ideas and working through challenging technical problems.",
  },
  {
    title: "AI & technology",
    description:
      "Learning about models, developer tools, and intelligent agents.",
  },
  {
    title: "Creative editing",
    description:
      "Combining rhythm, visuals, and storytelling through video editing.",
  },
  {
    title: "Vintage cars",
    description:
      "Fascinated by their timeless design and mechanical character.",
  },
];

/**
 * Light-neutral editorial About section providing concise context on education,
 * curiosity, and personal interests with a clean portrait/photograph frame.
 */
export function AboutSection() {
  return (
    <Section id="about" tone="light" ariaLabel="About Aritra Pal">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeader
            tone="light"
            eyebrow="About"
            title="Engineering curiosity with an editor's eye."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 5 columns: Clean portrait frame + Compact education block */}
          <Reveal delay={0.05} className="min-w-0 space-y-5 lg:col-span-5">
            {SITE_META.aboutPhoto.src ? (
              <figure className="overflow-hidden rounded-[var(--radius-sharp)] border border-black/12 bg-white">
                <img
                  src={SITE_META.aboutPhoto.src}
                  alt={SITE_META.aboutPhoto.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </figure>
            ) : (
              <MediaPlaceholder
                tone="light"
                kind="portrait"
                aspectRatio="4/3"
                label={SITE_META.aboutPhoto.label}
                note={SITE_META.aboutPhoto.note}
              />
            )}

            <div className="border border-black/10 bg-white">
              <div className="flex items-center justify-between border-b border-black/10 px-5 py-2.5 font-mono text-[10px] tracking-[0.14em] text-[#52555e] uppercase">
                <span>Education</span>
                <span className="h-1.5 w-1.5 bg-vermilion" aria-hidden="true" />
              </div>
              <dl className="divide-y divide-black/10 text-sm">
                <div className="grid grid-cols-3 gap-3 px-5 py-3">
                  <dt className="font-mono text-[11px] tracking-[0.08em] text-[#686b73] uppercase">
                    Degree
                  </dt>
                  <dd className="col-span-2 font-medium text-[#111216]">
                    {SITE_META.degree}
                  </dd>
                </div>
                <div className="grid grid-cols-3 gap-3 px-5 py-3">
                  <dt className="font-mono text-[11px] tracking-[0.08em] text-[#686b73] uppercase">
                    Institute
                  </dt>
                  <dd className="col-span-2 text-[#111216]">
                    {SITE_META.college}
                  </dd>
                </div>
                <div className="grid grid-cols-3 gap-3 px-5 py-3">
                  <dt className="font-mono text-[11px] tracking-[0.08em] text-[#686b73] uppercase">
                    Duration
                  </dt>
                  <dd className="col-span-2 font-mono text-xs text-[#4b4e57]">
                    {SITE_META.duration}
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>

          {/* Right 7 columns: Broad learning narrative + 4 areas of interest */}
          <div className="flex min-w-0 flex-col justify-between gap-8 lg:col-span-7">
            <Reveal delay={0.08} className="space-y-4">
              <p className="max-w-2xl text-[clamp(1.125rem,1.45vw,1.3125rem)] leading-[1.6] text-[#111216]">
                I&apos;m a CSE undergraduate specialising in AI &amp; ML, drawn
                to prompt engineering and AI-driven development. I enjoy building
                projects, experimenting with emerging technologies, and working
                with AI agents to turn early ideas into working software.
              </p>
              <p className="max-w-2xl text-sm leading-relaxed text-[#4b4e57] sm:text-base">
                Just as important to me is understanding the technology beneath
                what gets built—collaborating across team builds, questioning
                how systems behave, and continuously learning as I grow toward
                becoming an independent developer.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="grid gap-4 sm:grid-cols-2">
                {INTERESTS.map((item) => (
                  <SpotlightCard key={item.title} tone="light" className="h-full p-5">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display text-base font-semibold text-[#111216]">
                          {item.title}
                        </h3>
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 bg-black/15 transition-colors duration-200 group-hover:bg-vermilion"
                        />
                      </div>
                      <p className="text-sm leading-relaxed text-[#4b4e57]">
                        {item.description}
                      </p>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
