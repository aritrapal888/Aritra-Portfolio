import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { SITE_META } from "../../data/site";
import { Container } from "../ui/Container";
import { GitHubIcon, LinkedInIcon } from "../ui/SocialIcons";

/** Architectural footer with hairline divider, academic metadata, and verified links. */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="hairline-divider bg-canvas py-10">
      <Container className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="space-y-1.5">
          <p className="font-mono text-xs tracking-[0.1em] text-ink-primary uppercase">
            {SITE_META.name}
          </p>
          <p className="font-mono text-[11px] text-ink-muted">
            {SITE_META.degree} · {SITE_META.college}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-[0.08em] text-ink-secondary uppercase">
          <a
            href={`mailto:${SITE_META.contactEmail}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-ink-primary"
          >
            <Mail className="h-3.5 w-3.5 text-vermilion" aria-hidden="true" />
            <span>Email</span>
          </a>
          <a
            href={SITE_META.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-ink-primary"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={SITE_META.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-ink-primary"
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 text-ink-muted transition-colors hover:text-ink-primary"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <span className="text-ink-muted">© {year}</span>
        </div>
      </Container>
    </footer>
  );
}
