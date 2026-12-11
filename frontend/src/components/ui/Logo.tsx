// Brand logo: "the visitor" mark (hycanvas-marketing/brand): a two-legged
// easel holding a selected, tilted canvas with a painted stroke escaping the
// frame and a collaborator cursor flying in. Single-color monocon (strokes
// 3.2 / 1.6), drawn with currentColor so it recolors per surface. Brand rules:
// on the gradient the mark is always paper, on paper always ink; static copies
// of the masters live in /public/brand for non-React surfaces.

import { cn } from "@/lib/cn";
import { tr } from "@/lib/i18n";

// The brand's "paper" tone (mark color on gradient/dark surfaces). Part of the
// logo asset itself, not the app accent system.
const PAPER = "#171717";

/** The bare visitor mark, in currentColor. viewBox is 52x50. */
export function VisitorMark({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size * 1.04}
      height={size}
      viewBox="0 0 52 50"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 32 Q0 20 13 16 Q22 13 27 23 L29 10 Q31 1 40 4 Q45 6 44 12 L51 17 L42 21 Q41 36 28 43 Q12 48 5 32Z" fill="currentColor"/><path d="M10 26 Q21 19 31 30 Q21 40 10 26Z" fill="#FFD600"/><circle cx="39" cy="10" r="1.5" fill="#FFD600"/>
    </svg>
  );
}

export function LogoMark({ size = 32, variant = "gradient" }: { size?: number; variant?: "gradient" | "light" }) {
  return (
    <span
      className={cn("inline-grid shrink-0 place-items-center", variant === "gradient" ? "oc-gradient" : "bg-white/20")}
      // The official tile radius is 22% of the tile edge.
      style={{ width: size, height: size, borderRadius: Math.round(size * 0.22), color: PAPER }}
    >
      <VisitorMark size={size * 0.62} />
    </span>
  );
}

export function Logo({
  size = 32,
  variant = "gradient",
  className,
}: {
  size?: number;
  variant?: "gradient" | "light";
  className?: string;
}) {
  return (
    <span className={cn("flex items-center gap-2.5 text-lg font-extrabold tracking-tight", className)}>
      <LogoMark size={size} variant={variant} />
      {variant === "light" ? <span className="text-white">{tr("ui.hycanvas")}</span> : <span className="text-neutral-900">{tr("ui.hycanvas")}</span>}
    </span>
  );
}
