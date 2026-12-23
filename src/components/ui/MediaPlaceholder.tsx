import { Film, ImageIcon, UserRound } from "lucide-react";

type MediaKind = "portrait" | "screenshot" | "video";
type AspectRatio = "4/5" | "16/9" | "9/16" | "4/3";

interface MediaPlaceholderProps {
  kind: MediaKind;
  label: string;
  aspectRatio?: AspectRatio;
  note?: string;
  tone?: "dark" | "light";
  className?: string;
}

const ASPECT_CLASSES: Record<AspectRatio, string> = {
  "4/5": "aspect-[4/5]",
  "16/9": "aspect-video",
  "9/16": "aspect-[9/16]",
  "4/3": "aspect-[4/3]",
};

const KIND_ICON = {
  portrait: UserRound,
  screenshot: ImageIcon,
  video: Film,
};

const KIND_BADGE: Record<MediaKind, string> = {
  portrait: "PORTRAIT",
  screenshot: "VISUAL",
  video: "REEL",
};

/** Clean architectural frame reserving space for photography, screenshots, and video previews. */
export function MediaPlaceholder({
  kind,
  label,
  aspectRatio = "16/9",
  note,
  tone = "dark",
  className = "",
}: MediaPlaceholderProps) {
  const Icon = KIND_ICON[kind];
  const isLight = tone === "light";

  return (
    <div
      role="img"
      aria-label={note ? `${label} — ${note}` : label}
      className={`group relative overflow-hidden rounded-[var(--radius-sharp)] border transition-colors duration-300 ${
        isLight
          ? "border-black/12 bg-[#efefec] hover:border-black/25"
          : "border-[var(--rule-subtle)] bg-surface hover:border-[var(--rule-strong)]"
      } ${ASPECT_CLASSES[aspectRatio]} ${className}`}
    >
      {/* Subtle architectural cross-grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage: isLight
            ? "linear-gradient(to right, rgba(17,18,22,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,18,22,0.045) 1px, transparent 1px)"
            : "linear-gradient(to right, rgba(232,236,239,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(232,236,239,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Restrained overhead architectural light falloff */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28"
        style={{
          background: isLight
            ? "linear-gradient(180deg, rgba(255,255,255,0.55) 0%, transparent 100%)"
            : "linear-gradient(180deg, rgba(232,236,239,0.045) 0%, transparent 100%)",
        }}
      />

      {/* Corner registration marks */}
      <span
        aria-hidden="true"
        className={`absolute top-3 left-3 h-3 w-3 border-t border-l ${
          isLight ? "border-black/25" : "border-[var(--rule-strong)]"
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute top-3 right-3 h-3 w-3 border-t border-r ${
          isLight ? "border-black/25" : "border-[var(--rule-strong)]"
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute bottom-3 left-3 h-3 w-3 border-b border-l ${
          isLight ? "border-black/25" : "border-[var(--rule-strong)]"
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute right-3 bottom-3 h-3 w-3 border-r border-b ${
          isLight ? "border-black/25" : "border-[var(--rule-strong)]"
        }`}
      />

      <div className="relative flex h-full flex-col justify-between p-5">
        <div
          className={`flex items-center justify-between font-mono text-[10px] tracking-[0.12em] uppercase ${
            isLight ? "text-[#686b73]" : "text-ink-muted"
          }`}
        >
          <span>FRAME // {aspectRatio.replace("/", ":")}</span>
          <span className="text-vermilion">{KIND_BADGE[kind]}</span>
        </div>

        <div className="flex flex-col items-center gap-3 text-center">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-[var(--radius-sharp)] border ${
              isLight
                ? "border-black/12 bg-white text-[#353740]"
                : "border-[var(--rule-subtle)] bg-elevated text-ink-secondary"
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p
              className={`font-mono text-[11px] tracking-[0.12em] uppercase ${
                isLight ? "text-[#111216]" : "text-ink-primary"
              }`}
            >
              {label}
            </p>
            {note ? (
              <p
                className={`text-xs ${
                  isLight ? "text-[#52555e]" : "text-ink-muted"
                }`}
              >
                {note}
              </p>
            ) : null}
          </div>
        </div>

        <div
          className={`border-t pt-2 font-mono text-[10px] tracking-[0.08em] uppercase ${
            isLight
              ? "border-black/10 text-[#686b73]"
              : "border-[var(--rule-subtle)] text-ink-muted"
          }`}
        >
          Aritra Pal
        </div>
      </div>
    </div>
  );
}
