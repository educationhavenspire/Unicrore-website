"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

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

  useEffect(() => {
    const id = setInterval(() => setStep((s) => s + 1), SPOTLIGHT_MS);
    return () => clearInterval(id);
  }, []);

  const activeIndex = ((step % LEN) + LEN) % LEN;

  return (
    <div className="relative z-20 mx-auto max-w-7xl px-5 pb-10 sm:px-8 sm:pb-14 lg:pb-20">
      <div data-reveal className="pt-7 sm:pt-9">
        <div className="relative flex flex-col items-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/50 sm:text-sm">
            Trusted &amp; Featured In
          </p>
          <span className="sr-only" aria-live="polite">
            {PUBLICATIONS[activeIndex].name}
          </span>

          <div className="relative mt-6 h-14 w-full overflow-hidden [--slot:92px] sm:mt-7 sm:h-16 sm:[--slot:150px] lg:[--slot:190px]">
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
                    className="h-9 w-auto max-w-[200px] object-contain sm:h-11"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
