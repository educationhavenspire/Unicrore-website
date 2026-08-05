/**
 * Brand decorative elements derived from the Unicrore brand guidelines:
 * a braille-inspired dot/ring pattern and organic blob shapes.
 * All render in currentColor so callers control tint + opacity.
 */

type DivProps = React.SVGProps<SVGSVGElement>;

/** Tiled dot + ring pattern (the "Patterns" swatch from the guidelines). */
export function DotPattern({ className = "", ...rest }: DivProps) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      {...rest}
    >
      <defs>
        <pattern
          id="uc-dots"
          width="46"
          height="46"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="8" cy="8" r="4" fill="currentColor" />
          <circle
            cx="31"
            cy="14"
            r="6"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <circle cx="14" cy="34" r="3" fill="currentColor" />
          <circle
            cx="36"
            cy="36"
            r="4.5"
            stroke="currentColor"
            strokeWidth="2"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#uc-dots)" />
    </svg>
  );
}

/** Organic blob cluster (the fluid shapes from the brand collateral). */
export function Blob({ className = "", ...rest }: DivProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      fill="currentColor"
      aria-hidden="true"
      {...rest}
    >
      <path d="M52 21c19-11 46-9 63 6s24 41 15 62-33 34-56 33-45-15-53-36-1-46 15-59c5-3 11-4 16-6Z" />
    </svg>
  );
}

/** A single ring-blob (donut) shape used as a lighter accent. */
export function RingBlob({ className = "", ...rest }: DivProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      fill="currentColor"
      aria-hidden="true"
      {...rest}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M58 26c22-13 55-9 72 12s16 52-4 71-53 22-76 7-32-49-18-73c6-11 15-12 26-17Zm18 44c-13 5-19 22-12 34s26 14 37 5 11-28 0-37-16-6-25-2Z"
      />
    </svg>
  );
}
