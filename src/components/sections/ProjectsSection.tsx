import { useCallback, useMemo, useState, type MouseEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { PROJECTS } from "../../data/projects";
import type { Project, ProjectCategory, ProjectStatus } from "../../types/portfolio";
import { Container } from "../ui/Container";
import { MediaPlaceholder } from "../ui/MediaPlaceholder";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";
import { GitHubIcon } from "../ui/SocialIcons";

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

type CategoryFilter = "all" | ProjectCategory;

const STATUS_LABELS: Record<ProjectStatus, string> = {
  prototype: "Prototype",
  beta: "Beta",
  deployed: "Live Demo",
  learning: "Learning Repo",
};

function getContributionPreview(project: Project): {
  confirmed: boolean;
  text: string;
} {
  if (project.id === "maitri") {
    return {
      confirmed: true,
      text: "My contribution: Responder-related fixes (not primary SOS implementation).",
    };
  }
  if (project.id === "karigar") {
    return {
      confirmed: true,
      text: "My contribution: Backend & API-related work (exact scope pending confirmation).",
    };
  }
  if (project.attribution === "individual") {
    return {
      confirmed: true,
      text: "Individual repository developed independently.",
    };
  }
  return {
    confirmed: false,
    text: `${project.teamName ?? "Team build"} · Individual module breakdown pending confirmation.`,
  };
}

interface FeaturedProjectRowProps {
  project: Project;
  reversed: boolean;
  onSelect: (project: Project) => void;
  reducedMotion: boolean;
}

/** Alternating 12-column editorial feature showcase for flagship builds. */
function FeaturedProjectRow({
  project,
  reversed,
  onSelect,
  reducedMotion,
}: FeaturedProjectRowProps) {
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null);
  const leadImage = project.media.images[0];
  const contribution = getContributionPreview(project);

  const handleMouseMove = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      if (reducedMotion) return;
      const rect = event.currentTarget.getBoundingClientRect();
      setSpot({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      });
    },
    [reducedMotion]
  );

  const handleMouseLeave = useCallback(() => {
    setSpot(null);
  }, []);

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative grid gap-8 border border-black/10 bg-white p-6 shadow-[0_18px_42px_-24px_rgba(17,18,22,0.14)] transition-colors duration-300 hover:border-black/25 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10"
    >
      {/* Subtle pointer-follow surface sheen on hover-capable devices */}
      {spot && !reducedMotion ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden transition-opacity duration-300 lg:block"
          style={{
            background: `radial-gradient(460px circle at ${spot.x}px ${spot.y}px, rgba(224, 79, 51, 0.045), transparent 72%)`,
          }}
        />
      ) : null}

      {/* Top accent hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-vermilion transition-transform duration-300 group-hover:scale-x-100"
      />

      {/* Visual Stage (6 cols) */}
      <div
        className={`relative z-10 min-w-0 space-y-2.5 lg:col-span-6 ${
          reversed ? "lg:order-2" : ""
        }`}
      >
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Open ${project.name} case study and ${project.media.images.length}-image gallery`}
          className="block w-full cursor-pointer text-left focus-visible:outline-vermilion"
        >
          {leadImage?.src ? (
            <figure className="overflow-hidden rounded-[var(--radius-sharp)] border border-black/10 bg-[#f7f7f5]">
              <img
                src={leadImage.src}
                alt={leadImage.alt}
                loading="lazy"
                decoding="async"
                className="aspect-video w-full object-cover transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:scale-[1.015]"
              />
            </figure>
          ) : (
            <MediaPlaceholder
              tone="light"
              kind="screenshot"
              aspectRatio="16/9"
              label={leadImage?.label ?? project.name}
              note={project.category}
            />
          )}
        </button>

        <div className="flex items-center justify-between font-mono text-[11px] text-[#686b73]">
          <span className="inline-flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-vermilion" aria-hidden="true" />
            <span>{project.media.images.length} Gallery Frames</span>
          </span>
          {project.media.demoVideoLabel ? (
            <span className="uppercase">Demo Video Slot</span>
          ) : null}
        </div>
      </div>

      {/* Editorial Project Specification (6 cols) */}
      <div
        className={`relative z-10 flex min-w-0 flex-col justify-between gap-6 lg:col-span-6 ${
          reversed ? "lg:order-1" : ""
        }`}
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] tracking-[0.08em] text-[#52555e] uppercase">
            <span className="text-vermilion">{project.category}</span>
            <span aria-hidden="true" className="text-black/20">
              /
            </span>
            <span>
              {project.attribution === "team"
                ? project.teamName ?? "Team Project"
                : "Individual"}
            </span>
            {project.eventOrHackathon ? (
              <>
                <span aria-hidden="true" className="text-black/20">
                  /
                </span>
                <span>{project.eventOrHackathon}</span>
              </>
            ) : null}
            <span aria-hidden="true" className="text-black/20">
              /
            </span>
            <span className="border border-black/12 bg-[#f7f7f5] px-2 py-0.5 text-[10px] text-[#111216]">
              {STATUS_LABELS[project.status]}
            </span>
          </div>

          <h3 className="font-display text-2xl leading-tight font-semibold text-[#111216] sm:text-3xl">
            {project.name}
          </h3>

          <p className="text-[15px] leading-relaxed text-[#4b4e57]">
            {project.shortDescription}
          </p>

          <p
            className={`border-l-2 py-0.5 pl-3.5 text-xs leading-relaxed ${
              contribution.confirmed
                ? "border-vermilion text-[#111216]"
                : "border-black/15 text-[#52555e]"
            }`}
          >
            {contribution.text}
          </p>
        </div>

        <div className="space-y-5 border-t border-black/10 pt-5">
          <p className="font-mono text-[11px] leading-relaxed text-[#52555e]">
            <span className="mr-2 text-[#111216] uppercase">Stack:</span>
            {project.technologies.slice(0, 5).join(" · ")}
            {project.technologies.length > 5
              ? ` · +${project.technologies.length - 5} more`
              : ""}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-[var(--radius-sharp)] bg-[#111216] px-4 py-2.5 font-mono text-xs tracking-[0.08em] text-[#f4f4f2] uppercase transition-colors hover:bg-vermilion focus-visible:outline-vermilion"
            >
              <span>View Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            {project.repositoryUrl ? (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-sharp)] border border-black/15 bg-white px-4 py-2.5 font-mono text-xs tracking-[0.08em] text-[#111216] uppercase transition-colors hover:border-vermilion hover:text-vermilion focus-visible:outline-vermilion"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}

            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border-b border-black/25 px-1 py-2 font-mono text-xs tracking-[0.08em] text-[#111216] uppercase transition-colors hover:border-vermilion hover:text-vermilion focus-visible:outline-vermilion"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

interface AdditionalProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

/** Structured 2-column architectural card for Additional Projects. */
function AdditionalProjectCard({
  project,
  onSelect,
}: AdditionalProjectCardProps) {
  const leadImage = project.media.images[0];
  const contribution = getContributionPreview(project);

  return (
    <article className="group flex h-full flex-col justify-between border border-black/10 bg-white p-6 transition-colors duration-300 hover:border-black/25">
      <div className="space-y-5">
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Open ${project.name} case study and ${project.media.images.length}-image gallery`}
          className="block w-full cursor-pointer text-left focus-visible:outline-vermilion"
        >
          {leadImage?.src ? (
            <figure className="overflow-hidden rounded-[var(--radius-sharp)] border border-black/10 bg-[#f7f7f5]">
              <img
                src={leadImage.src}
                alt={leadImage.alt}
                loading="lazy"
                decoding="async"
                className="aspect-video w-full object-cover transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:scale-[1.015]"
              />
            </figure>
          ) : (
            <MediaPlaceholder
              tone="light"
              kind="screenshot"
              aspectRatio="16/9"
              label={leadImage?.label ?? project.name}
              note={project.category}
            />
          )}
        </button>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10.5px] tracking-[0.08em] text-[#52555e] uppercase">
            <span className="text-vermilion">{project.category}</span>
            <span aria-hidden="true" className="text-black/20">
              /
            </span>
            <span>
              {project.attribution === "team"
                ? project.teamName ?? "Team Project"
                : "Individual"}
            </span>
            {project.eventOrHackathon ? (
              <>
                <span aria-hidden="true" className="text-black/20">
                  /
                </span>
                <span>{project.eventOrHackathon}</span>
              </>
            ) : null}
          </div>

          <h3 className="font-display text-xl leading-snug font-semibold text-[#111216] sm:text-2xl">
            {project.name}
          </h3>

          <p className="text-sm leading-relaxed text-[#4b4e57]">
            {project.shortDescription}
          </p>

          <p
            className={`border-l-2 py-0.5 pl-3 text-xs leading-relaxed ${
              contribution.confirmed
                ? "border-vermilion text-[#111216]"
                : "border-black/15 text-[#52555e]"
            }`}
          >
            {contribution.text}
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-4 border-t border-black/10 pt-4">
        <p className="font-mono text-[11px] leading-relaxed text-[#52555e]">
          <span className="mr-2 text-[#111216] uppercase">Stack:</span>
          {project.technologies.slice(0, 4).join(" · ")}
          {project.technologies.length > 4
            ? ` · +${project.technologies.length - 4} more`
            : ""}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-[var(--radius-sharp)] bg-[#111216] px-3.5 py-2 font-mono text-[11px] tracking-[0.08em] text-[#f4f4f2] uppercase transition-colors hover:bg-vermilion focus-visible:outline-vermilion"
          >
            <span>Case Study ({project.media.images.length} Frames)</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {project.repositoryUrl ? (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] text-[#111216] uppercase transition-colors hover:text-vermilion focus-visible:outline-vermilion"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/**
 * Light-neutral Featured Projects showcase (#projects).
 * Distinguishes Featured flagship builds from Additional repositories, supports
 * data-derived category filtering, and opens the 5-image ProjectCaseStudyModal.
 */
export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");
  const prefersReducedMotion = Boolean(useReducedMotion());

  const categories = useMemo(() => {
    const counts = new Map<ProjectCategory, number>();
    for (const project of PROJECTS) {
      counts.set(project.category, (counts.get(project.category) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([category, count]) => ({
      category,
      count,
    }));
  }, []);

  const filteredProjects = useMemo(
    () =>
      selectedCategory === "all"
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === selectedCategory),
    [selectedCategory]
  );

  const featuredProjects = useMemo(
    () => filteredProjects.filter((project) => project.tier === "featured"),
    [filteredProjects]
  );

  const additionalProjects = useMemo(
    () => filteredProjects.filter((project) => project.tier === "additional"),
    [filteredProjects]
  );

  return (
    <Section id="projects" tone="light" ariaLabel="Featured Projects">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeader
            tone="light"
            eyebrow="Selected Work"
            title="Projects built across AI, 3D simulation, and full-stack systems."
            description="Four featured projects and four additional repositories—separating team collaboration from confirmed individual contributions."
          />
        </Reveal>

        {/* Architectural Category Filter Strip */}
        <Reveal delay={0.04}>
          <div className="flex flex-col justify-between gap-4 border-b border-black/10 pb-3 sm:flex-row sm:items-end">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                aria-pressed={selectedCategory === "all"}
                onClick={() => setSelectedCategory("all")}
                className={`cursor-pointer rounded-[var(--radius-sharp)] border px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] uppercase transition-colors focus-visible:outline-vermilion ${
                  selectedCategory === "all"
                    ? "border-vermilion bg-[#111216] text-[#f4f4f2]"
                    : "border-black/12 bg-white text-[#4b4e57] hover:border-vermilion/50 hover:text-[#111216]"
                }`}
              >
                All Projects ({PROJECTS.length})
              </button>

              {categories.map(({ category, count }) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() =>
                      setSelectedCategory((prev) =>
                        prev === category ? "all" : category
                      )
                    }
                    className={`cursor-pointer rounded-[var(--radius-sharp)] border px-3 py-1.5 font-mono text-[11px] tracking-[0.04em] transition-colors focus-visible:outline-vermilion ${
                      isActive
                        ? "border-vermilion bg-[#111216] text-[#f4f4f2]"
                        : "border-black/12 bg-white text-[#4b4e57] hover:border-vermilion/50 hover:text-[#111216]"
                    }`}
                  >
                    {category} ({count})
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 font-mono text-[11px] text-[#52555e]">
              <span>
                Showing <strong className="text-[#111216]">{filteredProjects.length}</strong> of{" "}
                {PROJECTS.length}
              </span>
              {selectedCategory !== "all" ? (
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  className="cursor-pointer border-b border-vermilion text-vermilion hover:text-[#111216]"
                >
                  Reset
                </button>
              ) : null}
            </div>
          </div>
        </Reveal>

        {/* Tier 1: Featured Projects */}
        {featuredProjects.length > 0 ? (
          <Reveal delay={0.06} className="space-y-6">
            <div className="flex items-center justify-between border-b border-black/10 pb-2.5 font-mono text-[11px] tracking-[0.12em] text-[#52555e] uppercase">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 bg-vermilion" />
                <span>Featured Projects</span>
              </span>
              <span>{featuredProjects.length} Flagship Builds</span>
            </div>

            <div className="space-y-8">
              {featuredProjects.map((project, index) => (
                <FeaturedProjectRow
                  key={project.id}
                  project={project}
                  reversed={index % 2 === 1}
                  onSelect={onSelectProject}
                  reducedMotion={prefersReducedMotion}
                />
              ))}
            </div>
          </Reveal>
        ) : null}

        {/* Tier 2: Additional Projects */}
        {additionalProjects.length > 0 ? (
          <Reveal
            delay={0.06}
            className={`space-y-6 ${featuredProjects.length > 0 ? "pt-4" : ""}`}
          >
            <div className="flex items-center justify-between border-b border-black/10 pb-2.5 font-mono text-[11px] tracking-[0.12em] text-[#52555e] uppercase">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 bg-black/30" />
                <span>Additional Projects</span>
              </span>
              <span>{additionalProjects.length} Repositories</span>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {additionalProjects.map((project) => (
                <AdditionalProjectCard
                  key={project.id}
                  project={project}
                  onSelect={onSelectProject}
                />
              ))}
            </div>
          </Reveal>
        ) : null}
      </Container>
    </Section>
  );
}
