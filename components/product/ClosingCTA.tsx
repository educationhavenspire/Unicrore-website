import { closingCta, riskLine } from "@/content/product-page";

const SIGNUP_URL = "https://tally.so/r/Ekgell";

export default function ClosingCTA() {
  return (
    <section id="cta" data-header-theme="dark" className="bg-ink-900 py-16 sm:py-24">
      <div data-reveal className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <h2 className="font-serif text-2xl font-semibold text-white sm:text-4xl">
          {closingCta.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
          {closingCta.body}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <a
            href={SIGNUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics="signup_submit"
            className="inline-flex items-center rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:brightness-110"
          >
            {closingCta.primaryCta}
          </a>
          <a
            href={SIGNUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 transition hover:text-white"
          >
            {closingCta.secondaryCta}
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

        {/* Always visible, never behind an accordion or interaction. */}
        <p className="mx-auto mt-10 max-w-xl text-[11px] leading-relaxed text-white/45">
          {riskLine}
        </p>
      </div>
    </section>
  );
}
