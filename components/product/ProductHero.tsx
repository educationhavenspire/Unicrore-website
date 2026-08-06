import { hero, heroChecklist } from "@/content/product-page";

export default function ProductHero() {
  return (
    <section
      id="hero"
      data-header-theme="dark"
      className="relative overflow-hidden bg-ink-900 py-24 sm:py-32 lg:py-40"
    >
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-accent-soft sm:text-sm">
            {hero.eyebrow}
          </p>
          <h1 className="mt-4 max-w-[18ch] font-serif text-[2rem] font-semibold leading-[1.12] text-white sm:text-5xl lg:text-[3.2rem]">
            Less confusion. <span className="text-accent-soft">Better decisions.</span>
          </h1>
          <p className="mt-5 max-w-[46ch] text-sm leading-relaxed text-white/70 sm:text-base">
            {hero.body}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#cta"
              data-analytics="hero_cta_click"
              className="inline-flex items-center rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:brightness-110"
            >
              {hero.primaryCta}
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 transition hover:text-white"
            >
              {hero.secondaryCta}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M9 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 border-l-4 border-l-accent bg-white/[0.04] p-7 sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-accent-soft">
            {heroChecklist.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-2xl font-semibold leading-tight text-white sm:text-[1.75rem]">
            {heroChecklist.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            {heroChecklist.body}
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {heroChecklist.items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-white/85"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="shrink-0 text-accent-soft"
                >
                  <path
                    d="M5 12l4 4 10-10"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
