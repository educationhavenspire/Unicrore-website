"use client";

import { useEffect, useRef } from "react";

/**
 * Giant footer watermark with a cursor-following "spotlight reveal": the
 * wordmark sits almost invisible and brightens where the pointer moves over the
 * footer. Implemented with a radial gradient masked by the wordmark artwork, its
 * centre tracking the mouse via CSS custom properties.
 */
export default function GhostWordmark() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const footer = el.closest("footer") ?? document.body;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const onLeave = () => {
      el.style.setProperty("--mx", "-9999px");
      el.style.setProperty("--my", "-9999px");
    };

    footer.addEventListener("mousemove", onMove);
    footer.addEventListener("mouseleave", onLeave);
    return () => {
      footer.removeEventListener("mousemove", onMove);
      footer.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const mask = "url(/brand/wordmark.png) center / contain no-repeat";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-1/2 z-0 w-[clamp(520px,94vw,1500px)] -translate-x-1/2 select-none"
      style={{
        aspectRatio: 1312 / 240,
        mask,
        WebkitMask: mask,
        backgroundImage:
          "radial-gradient(circle 440px at var(--mx, -9999px) var(--my, -9999px), rgba(69,31,85,0.32), rgba(69,31,85,0.04) 62%)",
      }}
    />
  );
}
