import { useEffect, useRef, useState, type RefObject } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { UserRound, X } from "lucide-react";
import { PROFILE_CARD_DATA, SITE_META } from "../../data/site";

interface ProfileCardPopoverProps {
  open: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
}

const CARD_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

/**
 * Collectible playing-card-inspired personal profile popover emerging from
 * the navbar avatar icon. Features a portrait-led composition, concise profile details,
 * and keyboard/outside-click/reduced-motion accessibility.
 */
export function ProfileCardPopover({
  open,
  onClose,
  triggerRef,
}: ProfileCardPopoverProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [showOtherTools, setShowOtherTools] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef(false);

  const closeWithFocusRestore = () => {
    restoreFocusRef.current = true;
    onClose();
  };

  useEffect(() => {
    if (!open) {
      setShowOtherTools(false);
      if (restoreFocusRef.current) {
        restoreFocusRef.current = false;
        triggerRef.current?.focus();
      }
      return;
    }

    const rafId = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeWithFocusRestore();
        return;
      }

      if (event.key === "Tab" && cardRef.current) {
        const focusable = Array.from(
          cardRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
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

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (
        cardRef.current?.contains(target) ||
        triggerRef.current?.contains(target)
      ) {
        return;
      }
      onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open, onClose, triggerRef]);

  return (
    <div
      style={{ perspective: "1100px" }}
      className="pointer-events-none absolute top-full left-0 z-[60] mt-3"
    >
      <AnimatePresence>
        {open ? (
          <motion.div
            ref={cardRef}
            id="profile-playing-card"
            role="dialog"
            aria-label="Aritra Pal profile card"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    scale: 0.28,
                    rotateY: -86,
                    rotateZ: -6,
                    x: -10,
                    y: -14,
                  }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    scale: 1,
                    rotateY: 0,
                    rotateZ: 0,
                    x: 0,
                    y: 0,
                  }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    scale: 0.72,
                    rotateY: 42,
                    rotateZ: 3,
                    y: -8,
                  }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.14 }
                : { duration: 0.46, ease: CARD_EASE }
            }
            style={{
              transformOrigin: "14px 0px",
              transformStyle: "preserve-3d",
            }}
            className="pointer-events-auto relative w-[min(20.5rem,calc(100vw-2rem))] max-h-[calc(100vh-5rem)] overflow-y-auto rounded-[6px] border border-white/20 bg-[#0b0c10] p-2 shadow-[0_32px_80px_-14px_rgba(0,0,0,0.96)]"
          >
            {/* Outer collector sleeve corner ticks */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t border-l border-vermilion/80"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-1.5 bottom-1.5 h-2.5 w-2.5 border-r border-b border-vermilion/80"
            />

            {/* Inner playing-card frame */}
            <div className="divide-y divide-white/10 rounded-[3px] border border-white/12 bg-[#111218]">
              {/* Card Title Bar */}
              <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold tracking-[-0.02em] text-ink-primary uppercase">
                    {PROFILE_CARD_DATA.name}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[10px] tracking-[0.08em] text-ink-muted uppercase">
                    CSE · AI &amp; ML
                  </p>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeWithFocusRestore}
                  aria-label="Close profile card"
                  className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-white/12 bg-surface text-ink-secondary transition-colors hover:border-vermilion/70 hover:text-ink-primary"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Portrait Artwork Window */}
              <div className="p-3">
                {SITE_META.portrait.src ? (
                  <figure className="overflow-hidden rounded-[2px] border border-white/15 bg-canvas">
                    <img
                      src={SITE_META.portrait.src}
                      alt={SITE_META.portrait.alt}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[5/4] w-full object-cover"
                    />
                  </figure>
                ) : (
                  <div
                    role="img"
                    aria-label={SITE_META.portrait.alt}
                    className="relative aspect-[5/4] w-full overflow-hidden rounded-[2px] border border-white/15 bg-canvas"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(ellipse 85% 60% at 50% 0%, rgba(244,244,242,0.11) 0%, rgba(224,79,51,0.12) 45%, #09090b 100%)",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 border border-white/10"
                    >
                      <div className="absolute top-1/2 left-1/2 h-3.5 w-px -translate-x-1/2 -translate-y-1/2 bg-vermilion/80" />
                      <div className="absolute top-1/2 left-1/2 h-px w-3.5 -translate-x-1/2 -translate-y-1/2 bg-vermilion/80" />
                    </div>
                    <div className="relative z-10 flex h-full flex-col justify-between p-4">
                      <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-ink-muted uppercase">
                        <span>HIT</span>
                        <span className="text-vermilion">PORTRAIT</span>
                      </div>
                      <div className="flex flex-col items-center gap-2 text-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-white/20 bg-surface/90 text-ink-primary">
                          <UserRound className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <p className="font-mono text-[10px] tracking-[0.14em] text-ink-primary uppercase">
                          {PROFILE_CARD_DATA.name}
                        </p>
                      </div>
                      <div className="border-t border-white/10 pt-2 text-center font-mono text-[9px] tracking-[0.1em] text-ink-secondary uppercase">
                        2025 — 2029
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Education & Institution */}
              <div className="space-y-1 px-3.5 py-2.5">
                <p className="text-xs font-medium leading-snug text-ink-primary">
                  {PROFILE_CARD_DATA.education}
                </p>
                <p className="font-mono text-[11px] text-ink-secondary">
                  {PROFILE_CARD_DATA.institution}
                </p>
              </div>

              {/* Concise Interests */}
              <div className="space-y-2 px-3.5 py-2.5">
                <p className="font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
                  Interests
                </p>
                <ul className="space-y-1.5 text-xs text-ink-secondary">
                  {PROFILE_CARD_DATA.interests.map((interest) => (
                    <li key={interest} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1 w-1 shrink-0 bg-vermilion"
                      />
                      <span className="leading-snug">{interest}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* AI Tools & Development Companions */}
              <div className="space-y-2.5 bg-canvas/55 px-3.5 py-3">
                <div className="space-y-0.5">
                  <p className="font-mono text-[10px] tracking-[0.1em] text-ink-primary uppercase">
                    {PROFILE_CARD_DATA.aiCompanionsLabel}
                  </p>
                  <p className="text-[11px] text-ink-muted">
                    {PROFILE_CARD_DATA.aiCompanionsNote}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {PROFILE_CARD_DATA.aiCompanions.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-[2px] border border-white/12 bg-surface px-2 py-0.5 font-mono text-[10px] text-ink-secondary"
                    >
                      {tool}
                    </span>
                  ))}
                  <button
                    type="button"
                    onClick={() => setShowOtherTools((prev) => !prev)}
                    aria-expanded={showOtherTools}
                    className={`cursor-pointer rounded-[2px] border bg-surface px-2 py-0.5 font-mono text-[10px] transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ink-primary ${
                      showOtherTools
                        ? "border-vermilion/60 text-ink-primary"
                        : "border-white/12 text-ink-secondary hover:border-white/28 hover:text-ink-primary"
                    }`}
                  >
                    Others
                  </button>
                  <AnimatePresence initial={false}>
                    {showOtherTools
                      ? PROFILE_CARD_DATA.otherAiCompanions.map((tool, index) => (
                          <motion.span
                            key={tool}
                            initial={
                              prefersReducedMotion
                                ? { opacity: 0 }
                                : { opacity: 0, y: 3, scale: 0.96 }
                            }
                            animate={
                              prefersReducedMotion
                                ? { opacity: 1, transition: { duration: 0.1 } }
                                : {
                                    opacity: 1,
                                    y: 0,
                                    scale: 1,
                                    transition: {
                                      duration: 0.16,
                                      delay: index * 0.025,
                                      ease: CARD_EASE,
                                    },
                                  }
                            }
                            exit={
                              prefersReducedMotion
                                ? { opacity: 0, transition: { duration: 0.1 } }
                                : {
                                    opacity: 0,
                                    y: 2,
                                    scale: 0.96,
                                    transition: {
                                      duration: 0.12,
                                      delay: 0,
                                      ease: CARD_EASE,
                                    },
                                  }
                            }
                            className="rounded-[2px] border border-white/12 bg-surface px-2 py-0.5 font-mono text-[10px] text-ink-secondary"
                          >
                            {tool}
                          </motion.span>
                        ))
                      : null}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
