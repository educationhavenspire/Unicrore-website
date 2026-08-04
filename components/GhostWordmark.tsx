"use client";

import { useEffect, useRef } from "react";

/**
 * Giant footer watermark with a cursor-following "spotlight reveal": the
 * wordmark sits almost invisible and brightens where the pointer moves over the
 * footer. Implemented with a radial gradient clipped to the text (background-clip
 * text) whose centre tracks the mouse via CSS custom properties.
 */
export default function GhostWordmark() {
  const ref = useRef<HTMLParagraphElement>(null);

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

  return (
    <p
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute bottom-[-30px] left-1/2 z-0 -translate-x-1/2 select-none whitespace-nowrap font-serif font-bold tracking-[-7px] sm:bottom-[-78px] sm:tracking-[-15px]"
      style={{
        fontSize: "clamp(120px, 22vw, 340px)",
        color: "transparent",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        backgroundImage:
          "radial-gradient(circle 440px at var(--mx, -9999px) var(--my, -9999px), rgba(69,31,85,0.32), rgba(69,31,85,0.04) 62%)",
      }}
    >
      unicrore.
    </p>
  );
}
