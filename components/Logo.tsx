type LogoProps = {
  className?: string;
  /** "light" for dark backgrounds (white), "dark" for light backgrounds (ink),
   *  "brand" for light backgrounds where the wordmark itself should read
   *  as brand purple (e.g. the floating header over light sections). */
  variant?: "light" | "dark" | "brand";
};

/**
 * Unicrore logo — the braille "U" mark (2×3 rounded squares) + "unicrore."
 * wordmark. Mark pattern (■ = filled, □ = ring):  ■ □ / □ □ / ■ ■
 */
export default function Logo({ className = "", variant = "light" }: LogoProps) {
  const color =
    variant === "light"
      ? "text-white"
      : variant === "brand"
        ? "text-brand-700"
        : "text-ink";
  return (
    <span className={`inline-flex items-center gap-2.5 ${color} ${className}`}>
      <BrailleMark className="h-7 w-auto shrink-0" />
      <span className="font-serif text-xl font-semibold tracking-tight">
        unicrore<span className="text-brand">.</span>
      </span>
    </span>
  );
}

// Grid layout for the mark, shared by the wordmark lockup and the app icon.
// "f" = filled squircle, "r" = ring (outlined) squircle.
const MARK_ROWS: ("f" | "r")[][] = [
  ["f", "r"],
  ["r", "r"],
  ["f", "f"],
];
const SQ = 9; // square size
const GAP = 4; // gap between squares
const SW = 2.6; // ring stroke width
const RX = 2.7; // corner radius

/** The Unicrore braille "U" mark — 2×3 rounded squares, in currentColor. */
export function BrailleMark({ className = "" }: { className?: string }) {
  const pitch = SQ + GAP;
  return (
    <svg
      viewBox="-1.6 -1.6 25.2 38.2"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      {MARK_ROWS.map((row, r) =>
        row.map((kind, c) => {
          const x = c * pitch;
          const y = r * pitch;
          return kind === "f" ? (
            <rect
              key={`${r}-${c}`}
              x={x}
              y={y}
              width={SQ}
              height={SQ}
              rx={RX}
              fill="currentColor"
            />
          ) : (
            <rect
              key={`${r}-${c}`}
              x={x + SW / 2}
              y={y + SW / 2}
              width={SQ - SW}
              height={SQ - SW}
              rx={RX - SW / 2}
              fill="none"
              stroke="currentColor"
              strokeWidth={SW}
            />
          );
        })
      )}
    </svg>
  );
}
