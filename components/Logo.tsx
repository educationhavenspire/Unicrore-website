type LogoProps = {
  className?: string;
  /** "light" for dark backgrounds (white), "dark" for light backgrounds (ink),
   *  "brand" for light backgrounds where the logo should read
   *  as brand purple (e.g. the floating header over light sections). */
  variant?: "light" | "dark" | "brand";
};

/**
 * The wordmark alone, without the symbol: the owner found the dots ugly
 * (2026-12-04). 24px tall, 131px wide.
 */
export default function Logo({ className = "", variant = "light" }: LogoProps) {
  return (
    <span role="img" aria-label="Unicrore" className={`inline-flex ${variant === "light" ? "text-white" : "text-brand-700"} ${className}`}>
      <Art name="wordmark" className="h-[24px]" />
    </span>
  );
}

/**
 * The brand's supplied artwork (guidelines v2.0, chapter 02), never redrawn or
 * retyped. Painted as a CSS mask so one file serves every approved colour:
 * American Purple or white, mark, word and full stop alike.
 */
const ART = { wordmark: 1312 / 240 } as const;

function Art({ name, className = "" }: { name: keyof typeof ART; className?: string }) {
  const mask = `url(/brand/${name}.png) center / contain no-repeat`;
  return <span aria-hidden className={`block shrink-0 bg-current ${className}`} style={{ aspectRatio: ART[name], mask, WebkitMask: mask }} />;
}
