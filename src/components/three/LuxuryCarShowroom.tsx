import {
  Component,
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { SHOWROOM_VEHICLES } from "../../data/showroom";

const LazyShowroomCanvas = lazy(() => import("./ShowroomCanvas"));

type AssetValidationState =
  | { status: "checking" }
  | { status: "ready"; url: string; dimensions?: string }
  | { status: "invalid"; reason: string };

class ShowroomErrorBoundary extends Component<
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

function detectWebGL(): boolean {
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

/** Validates GLB binary magic header ('glTF' = 0x67 0x6C 0x54 0x46) before passing to useGLTF. */
async function checkGlbHeader(
  modelPath: string,
  signal: AbortSignal
): Promise<AssetValidationState> {
  const response = await fetch(modelPath, {
    headers: { Range: "bytes=0-11" },
    signal,
  });
  if (!response.ok) {
    return {
      status: "invalid",
      reason: `HTTP ${response.status} — ${modelPath}`,
    };
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("text/html")) {
    return {
      status: "invalid",
      reason: `Missing GLB file (HTML returned) — ${modelPath}`,
    };
  }

  const reader = response.body?.getReader();
  if (!reader) {
    const buffer = await response.arrayBuffer();
    if (buffer.byteLength < 12) {
      return {
        status: "invalid",
        reason: `Empty/incomplete GLB (${buffer.byteLength} bytes) — ${modelPath}`,
      };
    }
    const bytes = new Uint8Array(buffer, 0, 4);
    const isGlb =
      bytes[0] === 0x67 &&
      bytes[1] === 0x6c &&
      bytes[2] === 0x54 &&
      bytes[3] === 0x46;
    return isGlb
      ? { status: "ready", url: modelPath }
      : { status: "invalid", reason: `Invalid GLB header — ${modelPath}` };
  }

  const { value } = await reader.read();
  void reader.cancel().catch(() => {});

  if (!value || value.byteLength < 12) {
    const size = value?.byteLength ?? 0;
    return {
      status: "invalid",
      reason: `Empty/incomplete GLB (${size} bytes) — ${modelPath}`,
    };
  }

  const isGlb =
    value[0] === 0x67 &&
    value[1] === 0x6c &&
    value[2] === 0x54 &&
    value[3] === 0x46;

  return isGlb
    ? { status: "ready", url: modelPath }
    : { status: "invalid", reason: `Invalid GLB header — ${modelPath}` };
}

function ShowroomStaticFallback({
  vehicleName,
  vehicleCategory,
  assetPath,
}: {
  vehicleName: string;
  vehicleCategory: string;
  assetPath: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${vehicleName} architectural exhibition turntable fallback`}
      className="relative flex h-full w-full flex-col items-center justify-center bg-[#09090b] p-6 text-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 54% at 50% 62%, rgba(224,79,51,0.14) 0%, rgba(24,27,36,0.3) 48%, #09090b 100%)",
        }}
      />
      <svg
        viewBox="0 0 640 240"
        fill="none"
        aria-hidden="true"
        className="relative z-10 w-full max-w-md opacity-80"
      >
        <ellipse
          cx="320"
          cy="158"
          rx="225"
          ry="42"
          stroke="#e04f33"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        />
        <ellipse
          cx="320"
          cy="172"
          rx="252"
          ry="50"
          stroke="#f4f4f2"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
      </svg>
      <div className="relative z-10 mt-2 space-y-1">
        <p className="font-mono text-[10px] tracking-[0.12em] text-vermilion uppercase">
          {vehicleCategory}
        </p>
        <p className="font-display text-lg font-semibold text-ink-primary">
          {vehicleName}
        </p>
        <p className="font-mono text-[10px] tracking-[0.08em] text-ink-muted">
          {assetPath}
        </p>
      </div>
    </div>
  );
}

interface LuxuryCarShowroomProps {
  /** Use compact selector columns when placed inside the 7-column left Creative split. */
  compact?: boolean;
}

/**
 * Interactive 5-vehicle 3D Automobile Exhibition positioned alongside Independent Creative Track.
 * Lazily mounts Three.js/WebGL near viewport, validates GLB binary headers before rendering,
 * loads only the active model on demand, and disposes unused GPU resources on switch.
 */
export function LuxuryCarShowroom({ compact = false }: LuxuryCarShowroomProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isSpinPaused, setIsSpinPaused] = useState(false);
  const [webglSupported] = useState<boolean>(() => detectWebGL());
  const [assetState, setAssetState] = useState<AssetValidationState>({
    status: "checking",
  });
  const [isModelLoading, setIsModelLoading] = useState(false);

  const activeVehicle = SHOWROOM_VEHICLES[selectedIndex] ?? SHOWROOM_VEHICLES[0];

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredView(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: "260px" }
    );
    loadObserver.observe(node);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    visibilityObserver.observe(node);

    return () => {
      loadObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setAssetState({ status: "checking" });

    checkGlbHeader(activeVehicle.modelPath, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) {
          setAssetState(result);
        }
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        const message =
          error instanceof Error ? error.message : "Failed to inspect GLB file.";
        setAssetState({ status: "invalid", reason: message });
      });

    return () => controller.abort();
  }, [activeVehicle.modelPath]);

  const handleModelLoadingChange = useCallback((loading: boolean) => {
    setIsModelLoading(loading);
  }, []);

  const handleModelLoaded = useCallback((summary: { dimensions: string }) => {
    setAssetState((prev) =>
      prev.status === "ready" ? { ...prev, dimensions: summary.dimensions } : prev
    );
  }, []);

  const handleModelError = useCallback((message: string) => {
    setAssetState({ status: "invalid", reason: message });
  }, []);

  const stepVehicle = (delta: number) => {
    setSelectedIndex(
      (prev) => (prev + delta + SHOWROOM_VEHICLES.length) % SHOWROOM_VEHICLES.length
    );
  };

  const loadableModelUrl = assetState.status === "ready" ? assetState.url : null;

  return (
    <div
      ref={containerRef}
      aria-label="3D Automobile Exhibition"
      className="relative overflow-hidden rounded-[var(--radius-sharp)] border border-[var(--rule-strong)] bg-[#0b0c10]"
    >
      {/* Showroom Header Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule-subtle)] bg-[#111218] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.14em] text-ink-secondary uppercase">
          <span aria-hidden="true" className="h-1.5 w-1.5 bg-vermilion" />
          <span>3D Automobile Exhibition</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => stepVehicle(-1)}
            aria-label="Previous vehicle"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-sharp)] border border-[var(--rule-subtle)] bg-surface text-ink-secondary transition-colors hover:border-vermilion hover:text-ink-primary"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setIsSpinPaused((prev) => !prev)}
            disabled={prefersReducedMotion}
            aria-pressed={isSpinPaused || prefersReducedMotion}
            aria-label={
              prefersReducedMotion
                ? "Turntable rotation paused by reduced motion setting"
                : isSpinPaused
                  ? "Resume turntable rotation"
                  : "Pause turntable rotation"
            }
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--radius-sharp)] border border-[var(--rule-subtle)] bg-surface px-3 font-mono text-[10px] tracking-[0.08em] text-ink-secondary uppercase transition-colors hover:border-vermilion hover:text-ink-primary disabled:cursor-default disabled:opacity-50"
          >
            {isSpinPaused || prefersReducedMotion ? (
              <Play className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Pause className="h-3 w-3" aria-hidden="true" />
            )}
            <span>
              {prefersReducedMotion
                ? "Static"
                : isSpinPaused
                  ? "Rotate"
                  : "Pause"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => stepVehicle(1)}
            aria-label="Next vehicle"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-sharp)] border border-[var(--rule-subtle)] bg-surface text-ink-secondary transition-colors hover:border-vermilion hover:text-ink-primary"
          >
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main 3D Architectural Display Stage */}
      <div className="relative h-[300px] w-full sm:h-[360px] lg:h-[400px]">
        {webglSupported && hasEnteredView ? (
          <ShowroomErrorBoundary
            fallback={
              <ShowroomStaticFallback
                vehicleName={activeVehicle.name}
                vehicleCategory={activeVehicle.category}
                assetPath={activeVehicle.modelPath}
              />
            }
          >
            <Suspense
              fallback={
                <ShowroomStaticFallback
                  vehicleName={activeVehicle.name}
                  vehicleCategory={activeVehicle.category}
                  assetPath={activeVehicle.modelPath}
                />
              }
            >
              <LazyShowroomCanvas
                vehicles={SHOWROOM_VEHICLES}
                activeVehicle={activeVehicle}
                loadableModelUrl={loadableModelUrl}
                isVisible={isVisible}
                reducedMotion={prefersReducedMotion || isSpinPaused}
                onModelLoadingChange={handleModelLoadingChange}
                onModelLoaded={handleModelLoaded}
                onModelError={handleModelError}
              />
            </Suspense>
          </ShowroomErrorBoundary>
        ) : (
          <ShowroomStaticFallback
            vehicleName={activeVehicle.name}
            vehicleCategory={activeVehicle.category}
            assetPath={activeVehicle.modelPath}
          />
        )}

        {/* Active Vehicle Plaque & Honest Model Status */}
        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex flex-col items-start justify-between gap-2 sm:inset-x-5 sm:bottom-5 sm:flex-row sm:items-end">
          <div className="border-l-2 border-vermilion bg-canvas/85 px-3.5 py-2 backdrop-blur-[2px]">
            <p className="font-mono text-[10px] tracking-[0.12em] text-vermilion uppercase">
              0{activeVehicle.order} / 0{SHOWROOM_VEHICLES.length} ·{" "}
              {activeVehicle.category}
            </p>
            <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink-primary sm:text-xl">
              {activeVehicle.name}
            </h3>
          </div>

          <div className="border border-white/12 bg-canvas/90 px-3 py-1.5 font-mono text-[10px] text-ink-secondary backdrop-blur-[2px]">
            {assetState.status === "checking" || isModelLoading ? (
              <span>Loading 3D Model...</span>
            ) : assetState.status === "ready" ? (
              <span>Drag to orbit · Continuous Turntable</span>
            ) : (
              <span className="text-ink-muted">{assetState.reason}</span>
            )}
          </div>
        </div>
      </div>

      {/* Five-Vehicle Selector Strip */}
      <div
        role="group"
        aria-label="Select vehicle in 3D showroom"
        className={`grid grid-cols-2 gap-px border-t border-[var(--rule-subtle)] bg-[var(--rule-subtle)] sm:grid-cols-3 ${
          compact ? "lg:grid-cols-5" : "lg:grid-cols-5"
        }`}
      >
        {SHOWROOM_VEHICLES.map((vehicle, index) => {
          const isSelected = index === selectedIndex;
          return (
            <button
              key={vehicle.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedIndex(index)}
              className={`flex min-w-0 cursor-pointer flex-col justify-between gap-1.5 border-t-2 px-3 py-2.5 text-left transition-colors ${
                index === SHOWROOM_VEHICLES.length - 1 ? "col-span-2 sm:col-span-1" : ""
              } ${
                isSelected
                  ? "border-t-vermilion bg-[#16171f] text-ink-primary"
                  : "border-t-transparent bg-[#0d0e13] text-ink-secondary hover:bg-[#13141c] hover:text-ink-primary"
              }`}
            >
              <span className="flex items-center justify-between gap-1.5 font-mono text-[9.5px] tracking-[0.08em] text-ink-muted uppercase">
                <span className="truncate">{vehicle.category}</span>
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 shrink-0 ${
                    isSelected ? "bg-vermilion" : "bg-white/15"
                  }`}
                />
              </span>
              <span className="font-display text-xs font-semibold leading-snug tracking-[-0.01em] text-ink-primary">
                {vehicle.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
