import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { Project, ProjectStatus } from "../../types/portfolio";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { ProjectGallery } from "./ProjectGallery";

interface ProjectCaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

const STATUS_LABELS: Record<ProjectStatus, string> = {
  prototype: "Prototype",
  beta: "Beta",
  deployed: "Live Demo Verified",
  learning: "Learning Project",
};

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

const MODAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Accessible case-study dialog displaying verified project metadata, attribution, and media slots. */
export function ProjectCaseStudyModal({
  project,
  onClose,
}: ProjectCaseStudyModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const rafId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-black/80"
          />

          {/* Dialog panel */}
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            aria-describedby="case-study-overview"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.28,
              ease: MODAL_EASE,
            }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[var(--radius-sharp)] border border-[var(--rule-strong)] bg-surface shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95)]"
          >
            {/* Modal top bar */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--rule-subtle)] px-6 py-5 sm:px-8">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="status">
                    {STATUS_LABELS[project.status]}
                  </Badge>
                  <Badge>
                    {project.attribution === "team"
                      ? project.teamName ?? "Team Project"
                      : "Individual Project"}
                  </Badge>
                  {project.eventOrHackathon ? (
                    <Badge>{project.eventOrHackathon}</Badge>
                  ) : null}
                </div>
                <h3
                  id="case-study-title"
                  className="font-display text-2xl font-semibold text-ink-primary sm:text-3xl"
                >
                  {project.name}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project case study"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-sharp)] border border-[var(--rule-subtle)] bg-elevated text-ink-secondary transition-colors hover:border-[var(--rule-strong)] hover:text-ink-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="space-y-8 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
              <div className="space-y-3">
                <p className="font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                  Overview
                </p>
                <p
                  id="case-study-overview"
                  className="text-base leading-relaxed text-ink-secondary"
                >
                  {project.detailedOverview}
                </p>
              </div>

              <div className="grid gap-6 border-y border-[var(--rule-subtle)] py-6 md:grid-cols-2">
                <div className="space-y-2">
                  <h4 className="font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                    Problem &amp; Objective
                  </h4>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {project.problemAndObjective}
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                    Approach &amp; Implementation
                  </h4>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {project.approachAndImplementation}
                  </p>
                </div>
              </div>

              {/* Confirmed Contribution & Team Attribution */}
              <div
                className={`border-l-2 bg-canvas/70 px-5 py-4 ${
                  project.contributionConfirmed
                    ? "border-vermilion"
                    : "border-[var(--rule-strong)]"
                }`}
              >
                <p className="font-mono text-[11px] tracking-[0.12em] text-ink-primary uppercase">
                  Individual Contribution &amp; Attribution
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {project.contributionSummary}
                </p>
                {project.teamMembers && project.teamMembers.length > 0 ? (
                  <p className="mt-2 font-mono text-[11px] text-ink-muted">
                    Team members ({project.teamName}): {project.teamMembers.join(" · ")}
                  </p>
                ) : null}
              </div>

              {/* Technology Stack */}
              <div className="space-y-3">
                <h4 className="font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>

              {/* Project Gallery (1-5 image slots) & Optional Demo Video */}
              <div className="space-y-3">
                <h4 className="font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                  Visual Media
                </h4>
                <ProjectGallery
                  key={project.id}
                  images={project.media.images}
                  demoVideoLabel={project.media.demoVideoLabel}
                  demoVideoNote={project.media.demoVideoNote}
                  portraitMode={project.id === "maitri"}
                />
              </div>
            </div>

            {/* Footer actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule-subtle)] bg-canvas/80 px-6 py-4 sm:px-8">
              <span className="font-mono text-[11px] text-ink-muted uppercase">
                {project.category}
              </span>
              <div className="flex flex-wrap items-center gap-3">
                {project.repositoryUrl ? (
                  <Button
                    variant="secondary"
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Repository
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                ) : null}
                {project.liveDemoUrl ? (
                  <Button
                    variant="primary"
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                ) : null}
                <Button variant="ghost" onClick={onClose}>
                  Close
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
