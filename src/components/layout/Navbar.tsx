import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowUpRight, Menu, UserRound, X } from "lucide-react";
import { NAV_ITEMS, SITE_META } from "../../data/site";
import { Container } from "../ui/Container";
import { GitHubIcon, LinkedInIcon } from "../ui/SocialIcons";
import { ProfileCardPopover } from "./ProfileCardPopover";

interface NavbarProps {
  currentPath?: string;
  onNavigate?: (to: string) => void;
}

/** Flat architectural header with clickable profile card trigger, navigation, and mobile drawer. */
export function Navbar({ currentPath = "/", onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const profileBtnRef = useRef<HTMLButtonElement>(null);

  const isCreativePage = currentPath === "/creative";

  const handleLinkNavigation = (
    event: MouseEvent<HTMLAnchorElement>,
    target: string
  ) => {
    setMenuOpen(false);
    setProfileOpen(false);

    if (!onNavigate) return;
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    if (isCreativePage) {
      event.preventDefault();
      onNavigate(target === "#top" ? "/" : `/${target}`);
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "border-b border-[var(--rule-subtle)] bg-canvas py-3.5"
          : "border-b border-transparent bg-transparent py-5"
      }`}
    >
      <Container className="flex items-center justify-between gap-6">
        <div className="relative flex items-center gap-2.5">
          <button
            ref={profileBtnRef}
            type="button"
            aria-expanded={profileOpen}
            aria-haspopup="dialog"
            aria-controls="profile-playing-card"
            aria-label={
              profileOpen ? "Close Aritra Pal profile card" : "Open Aritra Pal profile card"
            }
            onClick={() => {
              setMenuOpen(false);
              setProfileOpen((prev) => !prev);
            }}
            className={`group relative inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-[2px] border transition-colors ${
              profileOpen
                ? "border-vermilion bg-elevated text-ink-primary"
                : "border-[var(--rule-strong)] bg-surface text-ink-secondary hover:border-vermilion/80 hover:text-ink-primary"
            }`}
          >
            {SITE_META.portrait.src ? (
              <img
                src={SITE_META.portrait.src}
                alt=""
                className="h-full w-full object-cover"
              />
            ) : (
              <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span
              aria-hidden="true"
              className="absolute top-0 right-0 h-1 w-1 bg-vermilion"
            />
          </button>

          <a
            href={isCreativePage ? "/" : "#top"}
            onClick={(e) => handleLinkNavigation(e, "#top")}
            className="prompt-caret font-mono text-xs font-medium tracking-[0.12em] text-ink-primary uppercase"
          >
            {SITE_META.name}
          </a>

          <ProfileCardPopover
            open={profileOpen}
            onClose={() => setProfileOpen(false)}
            triggerRef={profileBtnRef}
          />
        </div>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActiveCreative = isCreativePage && item.id === "creative";
            return (
              <a
                key={item.id}
                href={isCreativePage ? `/${item.href}` : item.href}
                onClick={(e) => handleLinkNavigation(e, item.href)}
                aria-current={isActiveCreative ? "page" : undefined}
                className={`font-mono text-[11px] tracking-[0.08em] uppercase transition-colors ${
                  isActiveCreative
                    ? "text-vermilion"
                    : "text-ink-secondary hover:text-ink-primary"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={SITE_META.github}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 border-b border-[var(--rule-subtle)] pb-0.5 font-mono text-[11px] tracking-[0.08em] text-ink-secondary uppercase transition-colors hover:border-ink-primary hover:text-ink-primary sm:inline-flex"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => {
              setProfileOpen(false);
              setMenuOpen((prev) => !prev);
            }}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sharp)] border border-[var(--rule-subtle)] bg-surface text-ink-primary lg:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {menuOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-t border-b border-[var(--rule-subtle)] bg-surface lg:hidden"
        >
          <Container className="flex flex-col divide-y divide-[var(--rule-subtle)] py-2">
            {NAV_ITEMS.map((item) => {
              const isActiveCreative = isCreativePage && item.id === "creative";
              return (
                <a
                  key={item.id}
                  href={isCreativePage ? `/${item.href}` : item.href}
                  onClick={(e) => handleLinkNavigation(e, item.href)}
                  aria-current={isActiveCreative ? "page" : undefined}
                  className={`flex items-center py-3.5 font-mono text-xs tracking-[0.08em] uppercase transition-colors ${
                    isActiveCreative
                      ? "text-vermilion"
                      : "text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
            <div className="flex items-center gap-5 py-3.5">
              <a
                href={SITE_META.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.08em] text-ink-secondary uppercase hover:text-ink-primary"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_META.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.08em] text-ink-secondary uppercase hover:text-ink-primary"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
