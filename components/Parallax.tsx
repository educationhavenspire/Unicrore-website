"use client";

import { useEffect } from "react";

/**
 * Site-wide scroll parallax. Any element marked `data-parallax="<speed>"`
 * drifts vertically as it passes through the viewport — offset is relative
 * to how far the element is from vertical center, not raw scroll distance,
 * so the drift stays small and bounded no matter where the element sits on
 * the page. Used on the decorative Blob/RingBlob/DotPattern shapes already
 * scattered through the site, so the page feels alive without adding any
 * new UI chrome. Reduced-motion users get everything static.
 */
export default function Parallax() {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]"),
    );
    if (els.length === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      const vh = window.innerHeight;
      for (const el of els) {
        const speed = parseFloat(el.dataset.parallax || "0");
        const rect = el.getBoundingClientRect();
        const elementCenter = rect.top + rect.height / 2;
        const delta = (vh / 2 - elementCenter) * speed;
        el.style.transform = `translate3d(0, ${delta.toFixed(1)}px, 0)`;
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
