"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Blob, RingBlob, DotPattern } from "./Decor";

type Publication = {
  name: string;
  logoSrc: string;
  /** Logo file's native pixel size — keeps next/image's aspect ratio correct
   *  since the marks vary widely in shape (Hindustan Times is ~4x wider than
   *  tall, Deccan Herald is close to square). */
  logoWidth: number;
  logoHeight: number;
};

const PUBLICATIONS: Publication[] = [
  { name: "Deccan Herald", logoSrc: "/deccan-herald-transparent.png", logoWidth: 136, logoHeight: 110 },
  { name: "mint", logoSrc: "/mint-transparent.png", logoWidth: 178, logoHeight: 78 },
  { name: "Hindustan Times", logoSrc: "/hindustan-times-transparent.png", logoWidth: 262, logoHeight: 61 },
  { name: "Mathrubhumi", logoSrc: "/mathrubhumi-transparent.png", logoWidth: 170, logoHeight: 84 },
  { name: "News18", logoSrc: "/news18-transparent.png", logoWidth: 187, logoHeight: 83 },
  { name: "YourStory", logoSrc: "/yourstory-transparent.png", logoWidth: 185, logoHeight: 80 },
  { name: "The Indian Express", logoSrc: "/the-indian-express-transparent.png", logoWidth: 173, logoHeight: 88 },
  { name: "edex", logoSrc: "/edex-live-transparent.png", logoWidth: 179, logoHeight: 74 },
];

const LEN = PUBLICATIONS.length;
const SPOTLIGHT_MS = 2000;

/** Shortest signed distance from `step` to publication `i` around the circle
 *  — e.g. for 8 items this stays in roughly [-4, 3], so the one publication
 *  directly opposite the spotlight (where the wrap-around jump would happen)
 *  is always the one furthest away and fully faded out. */
function circularOffset(i: number, step: number): number {
  const raw = (((i - step) % LEN) + LEN) % LEN;
  return raw > LEN / 2 ? raw - LEN : raw;
}

export default function TrustedBy() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setStep((s) => s + 1), SPOTLIGHT_MS);
    return () => clearInterval(id);
  }, [paused]);

  const activeIndex = ((step % LEN) + LEN) % LEN;

  return (
    <section className="bg-white py-10 sm:py-14">
      <div data-reveal className="mx-auto max-w-7xl px-5 sm:px-8">
        <div
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-hero-from via-hero-via to-ink-900"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <RingBlob
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 text-accent/20"
            aria-hidden="true"
          />
          <Blob
            className="pointer-events-none absolute -bottom-12 -left-12 h-36 w-36 text-brand/20"
            aria-hidden="true"
          />
          <DotPattern
            className="pointer-events-none absolute right-6 top-6 h-20 w-28 text-white/[0.06]"
          />

          <div className="relative flex flex-col items-center px-6 pb-10 pt-8 sm:px-14 sm:pb-14 sm:pt-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/60 sm:text-sm">
              Trusted &amp; Featured In
            </p>
            <span className="sr-only" aria-live="polite">
              {PUBLICATIONS[activeIndex].name}
            </span>

            <div className="relative mt-7 h-16 w-full overflow-hidden [--slot:92px] sm:mt-9 sm:h-20 sm:[--slot:150px] lg:[--slot:190px]">
              {PUBLICATIONS.map((pub, i) => {
                const d = circularOffset(i, step);
                const dist = Math.abs(d);
                const isActive = dist === 0;
                const opacity = dist === 0 ? 1 : dist === 1 ? 0.45 : dist === 2 ? 0.2 : 0;
                const scale = dist === 0 ? 1 : dist === 1 ? 0.72 : dist === 2 ? 0.5 : 0.4;
                const blur = dist === 0 ? 0 : dist === 1 ? 0.5 : 1.5;

                return (
                  <div
                    key={pub.name}
                    aria-hidden={!isActive}
                    className="trusted-logo-slot absolute left-1/2 top-1/2"
                    style={{
                      transform: `translate(-50%, -50%) translateX(calc(var(--slot) * ${d})) scale(${scale})`,
                      opacity,
                      filter: blur ? `blur(${blur}px)` : undefined,
                    }}
                  >
                    <Image
                      src={pub.logoSrc}
                      alt={pub.name}
                      width={pub.logoWidth}
                      height={pub.logoHeight}
                      loading="eager"
                      className="h-10 w-auto max-w-[220px] object-contain sm:h-12"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
