import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, ArrowUpRight, UserRound } from "lucide-react";
import { SITE_META } from "../../data/site";
import { HeroMonolithBackdrop } from "../three/HeroMonolithBackdrop";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { SectionMarker } from "../ui/SectionMarker";
import { GitHubIcon, LinkedInIcon } from "../ui/SocialIcons";

const HERO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HERO_PATHWAYS = [
  {
    label: "Projects",
    meta: "8 Documented Builds",
    href: "#projects",
  },
  {
    label: "AI Lab",
    meta: "Models, Agents & Workflows",
    href: "#ai-exploration",
  },
  {
    label: "Creative Works",
    meta: "Video Editing Archive",
    href: "#creative",
  },
  {
    label: "Contact",
    meta: "Email, GitHub & LinkedIn",
    href: "#contact",
  },
] as const;

const FOCUS_PILLARS = [
  {
    area: "Software Development",
    detail:
      "Full-stack React & TypeScript interfaces, real-time Node.js backends, and spatial Android workflows.",
  },
  {
    area: "AI, ML & Agents",
    detail:
      "Computer vision pipelines, NLP classification, and active exploration of modern AI models and agentic tooling.",
  },
  {
    area: "Creative Video Editing",
    detail:
      "Visual pacing, narrative assembly, and atmospheric storytelling shaped in the edit timeline.",
  },
] as const;

/**
 * Scroll-choreographed portfolio Hero inspired by crystal-scroll-v2 (Yieldwell),
 * Dunelight topographic reliefs, Goldpane studio lighting, and Stardust framing.
 */
export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeBeat, setActiveBeat] = useState<0 | 1 | 2>(0);
  const [isDesktopInteractive, setIsDesktopInteractive] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktopInteractive(mq.matches && !prefersReducedMotion);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [prefersReducedMotion]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    scrollProgressRef.current = latest;
    const nextBeat: 0 | 1 | 2 = latest < 0.36 ? 0 : latest < 0.72 ? 1 : 2;
    setActiveBeat((prev) => (prev === nextBeat ? prev : nextBeat));
  });

  // Beat 1: Opening Identity + Portrait (0.00 -> 0.40)
  const beat1Opacity = useTransform(scrollYProgress, [0, 0.26, 0.4], [1, 1, 0]);
  const beat1Y = useTransform(scrollYProgress, [0, 0.4], [0, -34]);

  // Beat 2: Engineering & AI Core Focus (0.32 -> 0.74)
  const beat2Opacity = useTransform(
    scrollYProgress,
    [0.32, 0.44, 0.62, 0.74],
    [0, 1, 1, 0]
  );
  const beat2Y = useTransform(scrollYProgress, [0.32, 0.44, 0.74], [28, 0, -28]);

  // Beat 3: Horizon Settle & Pathways (0.68 -> 1.00)
  const beat3Opacity = useTransform(scrollYProgress, [0.68, 0.82, 1], [0, 1, 1]);
  const beat3Y = useTransform(scrollYProgress, [0.68, 0.84], [28, 0]);

  const enterProps = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: HERO_EASE },
        };

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label="Introduction"
      className={`relative ${isDesktopInteractive ? "md:h-[235vh]" : ""}`}
    >
      <div
        className={`relative flex flex-col justify-between overflow-hidden pt-24 pb-10 sm:pt-28 sm:pb-12 ${
          isDesktopInteractive ? "md:sticky md:top-0 md:h-screen" : ""
        }`}
      >
        {/* Full-bleed animated 3D topographic relief + luminous crystal backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          {/* Warm atmospheric studio horizon depth (Dunelight / Goldpane inspired) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 65% 50% at 52% 54%, rgba(224,79,51,0.16) 0%, rgba(245,158,11,0.06) 35%, rgba(24,27,36,0.28) 65%, #09090b 100%)",
            }}
          />

          <HeroMonolithBackdrop scrollProgressRef={scrollProgressRef} />

          {/* Localized readability gradient strictly behind left text & bottom seam */}
          <div
            className="absolute inset-y-0 left-0 w-full lg:w-[55%]"
            style={{
              background:
                "linear-gradient(90deg, rgba(9,9,11,0.84) 0%, rgba(9,9,11,0.48) 62%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-28"
            style={{
              background: "linear-gradient(180deg, transparent 0%, #09090b 100%)",
            }}
          />
        </div>

        <Container className="relative z-10 flex h-full flex-col justify-between gap-6">
          {/* Top studio specification bar */}
          <motion.div
            {...enterProps(0)}
            className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule-subtle)] pb-3.5 font-mono text-[11px] tracking-[0.12em] text-ink-secondary uppercase"
          >
            <span>{SITE_META.college} · B.Tech CSE (AI &amp; ML)</span>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-vermilion" />
              <span>{SITE_META.duration}</span>
            </div>
          </motion.div>

          {/* Interactive Choreographed Stage */}
          <div className="relative flex flex-1 items-center py-4 md:py-0">
            {/* BEAT 1: Identity + Prominent Portrait Plate framing the 3D Topographic Crystal */}
            <motion.div
              style={
                isDesktopInteractive
                  ? { opacity: beat1Opacity, y: beat1Y }
                  : undefined
              }
              aria-hidden={isDesktopInteractive && activeBeat !== 0}
              className={`grid w-full items-center gap-8 lg:grid-cols-12 ${
                isDesktopInteractive && activeBeat !== 0
                  ? "pointer-events-none"
                  : ""
              }`}
            >
              <div className="min-w-0 space-y-6 lg:col-span-6">
                <motion.div
                  {...enterProps(0.05)}
                  className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] text-ink-secondary uppercase"
                >
                  <SectionMarker />
                  <span>
                    Software Developer · AI Enthusiast · Creative Video Editor
                  </span>
                </motion.div>

                <motion.h1
                  {...enterProps(0.1)}
                  className="font-display text-[clamp(3rem,7.8vw,6.75rem)] leading-[0.88] font-bold tracking-[-0.045em] text-ink-primary uppercase"
                >
                  {SITE_META.name}
                </motion.h1>

                <motion.p
                  {...enterProps(0.16)}
                  className="max-w-lg text-[clamp(1rem,1.28vw,1.1875rem)] leading-[1.6] text-ink-primary/85"
                >
                  I&apos;m a Computer Science Engineering undergraduate
                  specialising in AI &amp; ML—building practical software,
                  exploring AI models, tools, and agents, and developing strong
                  prompt-engineering skills alongside creative video editing.
                </motion.p>

                <motion.div
                  {...enterProps(0.22)}
                  className="flex flex-wrap items-center gap-3 pt-2"
                >
                  <Button
                    href="#projects"
                    tabIndex={isDesktopInteractive && activeBeat !== 0 ? -1 : 0}
                  >
                    Explore Projects
                    <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                  <Button
                    variant="secondary"
                    href="#about"
                    tabIndex={isDesktopInteractive && activeBeat !== 0 ? -1 : 0}
                  >
                    About
                  </Button>
                  {SITE_META.resume.src ? (
                    <Button
                      variant="secondary"
                      href={SITE_META.resume.src}
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={isDesktopInteractive && activeBeat !== 0 ? -1 : 0}
                    >
                      Resume
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  ) : (
                    <Button
                      variant="secondary"
                      disabled
                      aria-disabled="true"
                      title="Resume PDF attachment awaiting supply (public/Aritra-Pal-Resume.pdf)"
                      aria-label="Resume PDF awaiting attachment"
                      tabIndex={isDesktopInteractive && activeBeat !== 0 ? -1 : undefined}
                    >
                      Resume
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  )}
                </motion.div>
              </div>

              {/* Right 4 columns: Sleek Portrait Plate leaving center 3D terrain & crystal open */}
              <motion.div
                {...enterProps(0.18)}
                className="mx-auto w-full min-w-0 max-w-[18.5rem] lg:col-span-4 lg:col-start-9 lg:ml-auto lg:max-w-[min(21rem,42vh)]"
              >
                {SITE_META.portrait.src ? (
                  <figure className="group relative overflow-hidden rounded-[var(--radius-sharp)] border border-[var(--rule-strong)] bg-surface shadow-[0_28px_70px_-15px_rgba(0,0,0,0.92)]">
                    <img
                      src={SITE_META.portrait.src}
                      alt={SITE_META.portrait.alt}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.02]"
                    />
                  </figure>
                ) : (
                  <div
                    role="img"
                    aria-label={`${SITE_META.portrait.label} (${SITE_META.portrait.note})`}
                    className="group relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-sharp)] border border-white/15 bg-[#0d0e13]/75 shadow-[0_32px_80px_-18px_rgba(0,0,0,0.95)] transition-colors duration-300 hover:border-vermilion/60"
                  >
                    {/* Warm rim + darkroom studio light gradient */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(ellipse 90% 60% at 50% 0%, rgba(244,244,242,0.12) 0%, rgba(224,79,51,0.08) 45%, rgba(9,9,11,0.9) 100%)",
                      }}
                    />

                    {/* Viewfinder framing guides */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-4 border border-white/10"
                    >
                      <div className="absolute inset-x-0 top-1/3 h-px bg-white/10 opacity-60" />
                      <div className="absolute inset-x-0 top-2/3 h-px bg-white/10 opacity-60" />
                      <div className="absolute inset-y-0 left-1/3 w-px bg-white/10 opacity-60" />
                      <div className="absolute inset-y-0 left-2/3 w-px bg-white/10 opacity-60" />
                      <div className="absolute top-1/2 left-1/2 h-4 w-px -translate-x-1/2 -translate-y-1/2 bg-vermilion/80" />
                      <div className="absolute top-1/2 left-1/2 h-px w-4 -translate-x-1/2 -translate-y-1/2 bg-vermilion/80" />
                    </div>

                    <div className="relative z-10 flex h-full flex-col justify-between p-6">
                      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-ink-secondary uppercase">
                        <span>PLATE // 4:5</span>
                        <span className="text-vermilion">PORTRAIT</span>
                      </div>

                      <div className="flex flex-col items-center gap-3 text-center">
                        <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-sharp)] border border-white/20 bg-canvas/85 text-ink-primary transition-colors duration-300 group-hover:border-vermilion">
                          <UserRound className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="space-y-1">
                          <p className="font-mono text-[11px] tracking-[0.14em] text-ink-primary uppercase">
                            {SITE_META.portrait.label}
                          </p>
                          <p className="text-xs text-ink-secondary">
                            {SITE_META.portrait.note}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.1em] text-ink-secondary uppercase">
                        <span>{SITE_META.name}</span>
                        <span>HIT</span>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>

            {/* BEAT 2 (Desktop scroll choreography): Pillars flanking the orbiting crystal */}
            {isDesktopInteractive ? (
              <motion.div
                style={{ opacity: beat2Opacity, y: beat2Y }}
                aria-hidden={activeBeat !== 1}
                className="pointer-events-none absolute inset-x-0 grid items-center gap-8 lg:grid-cols-12"
              >
                <div className="space-y-4 rounded-[var(--radius-sharp)] bg-canvas/55 p-6 backdrop-blur-[2px] lg:col-span-5">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
                    Multidisciplinary Focus
                  </p>
                  <h2 className="font-display text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[0.98] font-semibold text-ink-primary">
                    Code, intelligence, and cut rhythm.
                  </h2>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    Bridging analytical engineering with hands-on AI
                    experimentation and visual post-production.
                  </p>
                </div>

                <div className="divide-y divide-[var(--rule-subtle)] border-y border-[var(--rule-strong)] bg-canvas/75 lg:col-span-5 lg:col-start-8">
                  {FOCUS_PILLARS.map((pillar) => (
                    <div key={pillar.area} className="space-y-1.5 px-5 py-4">
                      <p className="font-display text-base font-medium text-ink-primary">
                        {pillar.area}
                      </p>
                      <p className="text-xs leading-relaxed text-ink-secondary">
                        {pillar.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : null}

            {/* BEAT 3 (Desktop scroll choreography): Horizon Pathways over topographic terrain */}
            {isDesktopInteractive ? (
              <motion.div
                style={{ opacity: beat3Opacity, y: beat3Y }}
                aria-hidden={activeBeat !== 2}
                className={`absolute inset-x-0 mx-auto max-w-3xl space-y-6 text-center ${
                  activeBeat === 2 ? "" : "pointer-events-none"
                }`}
              >
                <p className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
                  Navigate Portfolio
                </p>
                <h2 className="font-display text-[clamp(2.25rem,4.6vw,4rem)] leading-[0.98] font-semibold text-ink-primary">
                  Selected builds, AI exploration &amp; editing archive.
                </h2>
                <div className="mx-auto grid max-w-2xl divide-y divide-[var(--rule-subtle)] border-y border-[var(--rule-strong)] bg-canvas/80 text-left">
                  {HERO_PATHWAYS.map((pathway) => (
                    <a
                      key={pathway.href}
                      href={pathway.href}
                      tabIndex={activeBeat === 2 ? 0 : -1}
                      className="group flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-surface/90"
                    >
                      <span className="font-display text-base font-medium text-ink-primary">
                        {pathway.label}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[11px] text-ink-muted">
                          {pathway.meta}
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-vermilion"
                          aria-hidden="true"
                        />
                      </div>
                    </a>
                  ))}
                </div>
              </motion.div>
            ) : null}

            {/* Vertical 3-bar scroll choreography indicator */}
            {isDesktopInteractive ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 flex-col gap-2 md:flex"
              >
                {[0, 1, 2].map((index) => (
                  <span
                    key={index}
                    className={`w-[2px] transition-all duration-300 ${
                      activeBeat === index
                        ? "h-7 bg-vermilion"
                        : "h-4 bg-[var(--rule-strong)]"
                    }`}
                  />
                ))}
              </div>
            ) : null}
          </div>

          {/* Persistent bottom architectural baseline bar */}
          <motion.div
            {...enterProps(0.26)}
            className="grid gap-4 border-t border-[var(--rule-subtle)] pt-4 font-mono text-xs sm:grid-cols-3"
          >
            <div className="space-y-0.5">
              <p className="text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                Discipline
              </p>
              <p className="text-ink-primary">
                Software · AI &amp; ML · Creative Editing
              </p>
            </div>
            <div className="space-y-0.5">
              <p className="text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                {isDesktopInteractive ? "Scroll Choreography" : "Institution"}
              </p>
              <p className="text-ink-secondary">
                {isDesktopInteractive
                  ? "Scroll to glide across terrain & crystal"
                  : SITE_META.college}
              </p>
            </div>
            <div className="flex items-end justify-between gap-4 sm:justify-end">
              <a
                href={SITE_META.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-ink-primary"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_META.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-ink-primary"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}
