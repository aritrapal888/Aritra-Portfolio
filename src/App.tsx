import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { AppShell } from "./components/layout/AppShell";
import { AboutSection } from "./components/sections/AboutSection";
import { AiExplorationSection } from "./components/sections/AiExplorationSection";
import { ContactSection } from "./components/sections/ContactSection";
import { CreativeWorksSection } from "./components/sections/CreativeWorksSection";
import { ExperienceSection } from "./components/sections/ExperienceSection";
import { HeroSection } from "./components/sections/HeroSection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { SkillsSection } from "./components/sections/SkillsSection";
import { ProjectCaseStudyModal } from "./components/ui/ProjectCaseStudyModal";
import { CREATIVE_WORKS } from "./data/creative";
import type { Project } from "./types/portfolio";

const LazyCreativePage = lazy(() =>
  import("./components/pages/CreativePage").then((mod) => ({
    default: mod.CreativePage,
  }))
);

const HOME_TITLE = "Aritra Pal — Developer, AI Explorer & Creative Editor";
const CREATIVE_TITLE = "Creative Works & Video Editing — Aritra Pal";

function normalizeRoute(pathname: string): "/" | "/creative" {
  const cleaned = pathname.replace(/\/+$/, "") || "/";
  return cleaned === CREATIVE_WORKS.dedicatedRoute ? "/creative" : "/";
}

function scrollToTarget(hash: string) {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const behavior: ScrollBehavior = prefersReducedMotion ? "auto" : "smooth";

  if (!hash) {
    window.scrollTo({ top: 0, behavior: "auto" });
    return;
  }

  const targetId = hash.replace(/^#/, "");
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior, block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    });
  });
}

/**
 * Portfolio application root.
 * Manages client-side routing between the homepage sections and the lazy-loaded /creative page,
 * preserving browser back/forward history and anchor scrolling.
 */
export function App() {
  const [routePath, setRoutePath] = useState<"/" | "/creative">(() =>
    normalizeRoute(window.location.pathname)
  );
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    document.title = routePath === "/creative" ? CREATIVE_TITLE : HOME_TITLE;
  }, [routePath]);

  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = normalizeRoute(window.location.pathname);
      setSelectedProject(null);
      setRoutePath(nextRoute);
      scrollToTarget(nextRoute === "/" ? window.location.hash : "");
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const [rawPath, rawHash] = to.split("#");
    const nextRoute = normalizeRoute(rawPath || "/");
    const nextHash = rawHash ? `#${rawHash}` : "";
    const targetUrl = `${nextRoute}${nextHash}`;

    setSelectedProject(null);

    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState(null, "", targetUrl);
    }

    setRoutePath(nextRoute);
    scrollToTarget(nextHash);
  }, []);

  return (
    <AppShell currentPath={routePath} onNavigate={navigate}>
      {routePath === "/creative" ? (
        <Suspense
          fallback={
            <div className="min-h-screen bg-canvas pt-32 text-center font-mono text-xs text-ink-secondary uppercase">
              Loading Creative Archive...
            </div>
          }
        >
          <LazyCreativePage onNavigate={navigate} />
        </Suspense>
      ) : (
        <>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <AiExplorationSection />
          <CreativeWorksSection onNavigate={navigate} />
          <ExperienceSection />
          <ContactSection />

          <ProjectCaseStudyModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </>
      )}
    </AppShell>
  );
}
