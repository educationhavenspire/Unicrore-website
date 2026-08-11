import Image from "next/image";
import Header from "./Header";
import { Blob, RingBlob, DotPattern } from "./Decor";
import AnimatedStat from "./AnimatedStat";
import TrustedBy from "./TrustedBy";
const STATS: {
  value: number;
  decimals?: number;
  suffix: string;
  label: string;
  icon: string;
}[] = [
  {
    value: 1,
    suffix: "Cr+",
    label: "community Members",
    icon: "M9 11a3 3 0 100-6 3 3 0 000 6zm7 0a3 3 0 100-6 3 3 0 000 6zM3 19a6 6 0 0112 0M15 13a6 6 0 016 6",
  },
  {
    value: 4.9,
    decimals: 1,
    suffix: "/5",
    label: "community Rating",
    icon: "M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.1l1-5.8L3.5 9.2l5.9-.9L12 3z",
  },
  {
    value: 10,
    suffix: "+",
    label: "Years of Trust",
    icon: "M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3z",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      data-header-theme="dark"
      className="relative overflow-hidden bg-ink-900 lg:min-h-screen"
    >
      {/* Mobile background — a static brand-gradient wash with soft blob
          accents, standing in for the wave video. The video's wide crop
          only reads correctly on bigger screens, so phones get this instead. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-hero-from via-hero-via to-ink-900 sm:hidden">
        <RingBlob
          data-parallax="0.05"
          className="absolute -right-16 top-16 h-72 w-72 text-accent/25"
        />
        <Blob
          data-parallax="-0.06"
          className="absolute -left-20 bottom-0 h-64 w-64 text-brand/20"
        />
        <DotPattern
          data-parallax="0.08"
          className="absolute right-4 top-4 h-32 w-40 text-white/[0.06]"
        />
      </div>

      {/* Fixed-height stage for the video + blend overlays, pinned to the
          top of the section rather than stretching with it. The content
          column below is forced to at least one screen tall (sm:min-h-screen)
          so Trusted-By stays below the fold — without this fixed stage, the
          video's bottom-0 anchor would stretch down with that height, leaving
          a big gap of flat background above it instead of sitting under the
          copy. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-screen">
        {/* Background video — the mood-setting highlight. Anchored full-width
            along the bottom at its natural aspect (like the source framing), so
            the wave spans the full width low in the hero with dark space above.
            Desktop/tablet only — on mobile it would need to zoom into a tiny
            unrecognizable sliver of the wave, so phones get the gradient above. */}
        <video
          className="absolute inset-x-0 bottom-0 hidden w-full min-w-[1100px] left-1/2 -translate-x-1/2 sm:block"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent, #000 15%, #000 82%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent, #000 15%, #000 82%, transparent)",
          }}
          poster="/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        >
          {/* WebM first — ~1.25MB vs the MP4's ~6.6MB, a ~5x transfer
              saving. All modern browsers support it; MP4 is the fallback
              for anything that doesn't. */}
          <source src="/hero-bg.webm" type="video/webm" />
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Blend overlays: dark at the top (header + heading), fading to reveal the
            wave low in the hero; a soft left wash keeps the text legible. */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-900/15 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/45 via-transparent to-transparent" />
      </div>

      <Header />

      <div className="relative z-20 mx-auto grid max-w-7xl items-center gap-8 px-5 pb-10 pt-24 sm:min-h-screen sm:px-8 sm:pb-14 sm:pt-24 lg:grid-cols-2 lg:gap-12 lg:pb-16 lg:pt-28">
        {/* Left: copy */}
        <div>
          <h1 className="font-serif text-[2.1rem] font-semibold leading-[1.15] text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
            Curated.
            <br />
            Simple.
            <br />
            <span className="text-gradient-brand">Done.</span>
          </h1>
          {/* Stats with dividers */}
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4 sm:mt-6 sm:gap-y-5">
            {STATS.map((s, i) => (
              <div key={s.label} className="flex items-center gap-6">
                {i > 0 && (
                  <span className="hidden h-10 w-px bg-white/15 sm:block" />
                )}
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] text-accent-soft">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d={s.icon}
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div>
                    <div className="text-xl font-bold text-white">
                      <AnimatedStat
                        value={s.value}
                        decimals={s.decimals}
                        suffix={s.suffix}
                      />
                    </div>
                    <div className="text-xs font-medium text-white/55">
                      {s.label}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 sm:mt-6">
            <a
              href="https://tally.so/r/Ekgell"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-700 sm:px-7 sm:py-3.5"
            >
             <svg
  width="17"
  height="17"
  viewBox="0 0 24 24"
  fill="none"
>
  <path
    d="M3 17L9 11L13 15L21 7"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
  <path
    d="M15 7H21V13"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
</svg>
              Start investing
            </a>
          </div>
        </div>

        {/* Right: high-res 3D scene (transparent PNG) over the wave.
            Hidden on mobile — it was designed to sit over the wide wave crop,
            which mobile no longer shows, so it just adds clutter there. */}
        <div className="relative hidden sm:block">
          <Image
            src="/hero-scene.png"
            alt="Unicrore platform shown on phone and tablet with AI advice, learning and rewards"
            width={1276}
            height={1233}
            priority
            sizes="(min-width: 1024px) 500px, 50vw"
            className="mx-auto h-auto w-full max-w-[500px] object-contain lg:ml-auto lg:mr-0"
            style={{ filter: "drop-shadow(0 24px 50px rgba(0,0,0,0.45))" }}
          />
        </div>
      </div>

      <TrustedBy />
    </section>
  );
}
