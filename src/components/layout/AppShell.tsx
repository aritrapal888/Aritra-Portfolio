import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

interface AppShellProps {
  children: ReactNode;
  currentPath?: string;
  onNavigate?: (to: string) => void;
}

/** Root application shell with skip link, subtle editorial film grain, navigation, and footer. */
export function AppShell({
  children,
  currentPath = "/",
  onNavigate,
}: AppShellProps) {
  return (
    <div id="top" className="relative min-h-screen bg-canvas text-ink-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-[var(--radius-sharp)] focus:bg-ink-primary focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:tracking-[0.08em] focus:text-canvas focus:uppercase"
      >
        Skip to content
      </a>

      {/* Fine editorial film grain overlay (zero decorative blobs) */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-40 opacity-[0.02]"
      />

      <Navbar currentPath={currentPath} onNavigate={onNavigate} />
      <main id="main-content" className="relative z-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}
