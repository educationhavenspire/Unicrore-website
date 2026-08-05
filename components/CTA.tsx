import { Blob, DotPattern } from "./Decor";

export default function CTA() {
  return (
    <section id="signup" className="relative overflow-hidden bg-white py-20">
      <Blob
        data-parallax="0.07"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 text-lavender-100"
      />
      <Blob
        data-parallax="-0.09"
        className="pointer-events-none absolute -right-20 bottom-4 h-64 w-64 rotate-45 text-lavender-100"
      />
      <DotPattern
        data-parallax="0.05"
        className="pointer-events-none absolute right-8 top-10 hidden h-28 w-40 text-brand/10 md:block"
      />
      <div
        data-reveal
        className="relative mx-auto max-w-3xl px-5 text-center sm:px-8"
      >
        {/* Grouped avatars */}
        <div className="flex items-center justify-center -space-x-4">
          {[
            { i: "AK", c: "from-accent to-brand" },
            { i: "RS", c: "from-brand to-brand-700" },
            { i: "PN", c: "from-brand-600 to-accent" },
          ].map((a, idx) => (
            <span
              key={idx}
              className={`flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br ${a.c} text-sm font-semibold text-white shadow-lg`}
            >
              {a.i}
            </span>
          ))}
        </div>

        <h2 className="mt-8 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">
          Ready to grow your Mutual Fund
          <br className="hidden sm:block" /> Distribution Business{" "}
          <span className="text-brand">exponentially?</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted">
          At Unicrore, we believe managing a wealth business should be simple and
          fun. We take care of your tech, products, and back-end research and
          marketing support so you can focus on what matters most — your clients.
        </p>

        <a
          href="#"
          className="btn-brand mt-9 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-brand/30 transition hover:brightness-110"
        >
          Sign Up Today
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12h14M13 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}
