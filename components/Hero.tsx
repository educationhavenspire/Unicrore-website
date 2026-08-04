import Header from "./Header";

const STATS = [
  {
    value: "1Cr+",
    label: "community Members",
    icon: "M9 11a3 3 0 100-6 3 3 0 000 6zm7 0a3 3 0 100-6 3 3 0 000 6zM3 19a6 6 0 0112 0M15 13a6 6 0 016 6",
  },
  {
    value: "4.9/5",
    label: "community Rating",
    icon: "M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.1l1-5.8L3.5 9.2l5.9-.9L12 3z",
  },
  {
    value: "10+",
    label: "Years of Trust",
    icon: "M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3z",
  },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-ink-900">
      {/* Background video — the mood-setting highlight. Anchored full-width
          along the bottom at its natural aspect (like the source framing), so
          the wave spans the full width low in the hero with dark space above. */}
      <video
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full min-w-[1100px] -translate-x-1/2 left-1/2"
        style={{
          maskImage: "linear-gradient(to bottom, transparent, #000 15%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 15%)",
        }}
        poster="/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        {/* <source src="/hero-bg.webm" type="video/webm" /> */}
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Blend overlays: dark at the top (header + heading), fading to reveal the
          wave low in the hero; a soft left wash keeps the text legible. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-900/15 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink-900/45 via-transparent to-transparent" />

      <Header />

      <div className="relative z-20 mx-auto grid max-w-7xl items-center gap-12 px-5 pb-24 pt-36 sm:px-8 lg:grid-cols-2 lg:pb-28 lg:pt-40">
        {/* Left: copy */}
        <div>
          <h1 className="font-serif text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-[3.4rem]">
            Transforming
            <br />
            Mutual Fund Distribution
            <br />
            with <span className="text-gradient-brand">Advanced Tech</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
            Everything you need to grow your MFD business — advanced tech,
            product research, learning, marketing and full support — so you can
            focus on your clients.
          </p>

          {/* Stats with dividers */}
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-6">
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
                      {s.value}
                    </div>
                    <div className="text-xs font-medium text-white/55">
                      {s.label}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <a
              href="https://tally.so/r/Ekgell"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-brand/40 transition hover:brightness-110"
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

        {/* Right: high-res 3D scene (transparent PNG) over the wave */}
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-scene.png"
            alt="Unicrore platform shown on phone and tablet with AI advice, learning and rewards"
            className="mx-auto w-full max-w-[500px] object-contain lg:ml-auto lg:mr-0"
            style={{ filter: "drop-shadow(0 24px 50px rgba(0,0,0,0.45))" }}
          />
        </div>
      </div>
    </section>
  );
}
