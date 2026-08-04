"use client";

import { useEffect } from "react";

/**
 * Site-wide scroll reveal. Any element marked `data-reveal` has its direct
 * children fade + rise into view (with a stagger) as it enters the viewport.
 * Above-the-fold blocks show immediately (no flash); reduced-motion users and
 * browsers without IntersectionObserver get everything shown instantly.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (els.length === 0) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.remove("reveal-pending");
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -12% 0px" },
    );

    const vh = window.innerHeight;
    els.forEach((el) => {
      // Already well within view on load → show now (avoids hidden-then-shown flash).
      if (el.getBoundingClientRect().top < vh * 0.75) {
        el.classList.add("in");
      } else {
        el.classList.add("reveal-pending");
        io.observe(el);
      }
    });

    return () => io.disconnect();
  }, []);

  return null;
}
