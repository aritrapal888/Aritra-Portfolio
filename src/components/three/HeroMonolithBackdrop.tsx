import {
  Component,
  Suspense,
  lazy,
  useEffect,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from "react";
import { useReducedMotion } from "framer-motion";

const LazyMonolithCanvas = lazy(() => import("./HeroMonolithCanvas"));

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function hasWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

/** Static topographic contour & crystal fallback when WebGL is unavailable. */
function StaticTopographicFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-canvas"
    >
      <div
        className="absolute inset-0 opacity-65"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 55% 48%, rgba(224, 79, 51, 0.14) 0%, rgba(38, 43, 56, 0.16) 48%, transparent 80%)",
        }}
      />
      <svg
        viewBox="0 0 1200 700"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-55"
      >
        <path
          d="M0 470 Q 240 390, 480 460 T 960 440 T 1200 470"
          stroke="#e04f33"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <path
          d="M0 510 Q 260 430, 520 500 T 980 480 T 1200 510"
          stroke="#94a3b8"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <path
          d="M0 550 Q 280 470, 560 540 T 1000 520 T 1200 550"
          stroke="#64748b"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        <path
          d="M0 595 Q 300 520, 600 585 T 1040 565 T 1200 595"
          stroke="#475569"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

interface HeroMonolithBackdropProps {
  scrollProgressRef: MutableRefObject<number>;
}

/**
 * Lazy-loaded architectural 3D backdrop wrapper with offscreen pause,
 * WebGL capability check, error boundary, and topographic SVG fallback.
 */
export function HeroMonolithBackdrop({
  scrollProgressRef,
}: HeroMonolithBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isVisible, setIsVisible] = useState(true);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    setWebglReady(hasWebGLSupport());
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.02 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const fallback = <StaticTopographicFallback />;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-canvas"
    >
      {webglReady ? (
        <WebGLErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <LazyMonolithCanvas
              isVisible={isVisible}
              reducedMotion={prefersReducedMotion}
              scrollProgressRef={scrollProgressRef}
            />
          </Suspense>
        </WebGLErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
