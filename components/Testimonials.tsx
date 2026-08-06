import { DotPattern, RingBlob } from "./Decor";

const TESTIMONIALS = [
  {
    quote:
      "Unicrore's tech gave my practice a serious edge. Onboarding associates and tracking their portfolios now takes minutes, not days.",
    name: "Rahul Verma",
    role: "Distribution Partner, Pune",
    initials: "RV",
    featured: false,
  },
  {
    quote:
      "Unicrore's identity system brings clarity and consistency to our brand. It's scalable, thoughtfully designed, and truly built for the future.",
    name: "Anusha Sharma",
    role: "CEO, Fintech",
    initials: "AS",
    featured: true,
  },
  {
    quote:
      "A scalable, dependable system that grows with you. The support team genuinely understands what distributors need.",
    name: "Karan Mehta",
    role: "Wealth Advisor, Delhi",
    initials: "KM",
    featured: false,
  },
];

export default function Testimonials() {
  return (
    <section
      data-header-theme="dark"
      className="relative overflow-hidden bg-gradient-to-b from-ink-900 to-ink-800 py-20"
    >
      <DotPattern
        data-parallax="0.06"
        className="pointer-events-none absolute right-0 top-8 h-40 w-56 text-white/[0.06]"
      />
      <RingBlob
        data-parallax="-0.08"
        className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 text-brand/20"
      />
      <div
        data-reveal
        className="relative mx-auto max-w-4xl px-5 text-center sm:px-8"
      >
        <h2 className="font-serif text-3xl font-semibold text-white sm:text-4xl">
          Grow your Associate&apos;s Wealth
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/60">
          We&apos;re a team of seasoned experts with the singular goal of helping
          you build a scalable, future-ready distribution business. Here&apos;s
          what some of India&apos;s leading distributors, IFAs, and financial advisors
          have to say about building with us.
        </p>
      </div>

      <div
        data-reveal
        className="mx-auto mt-14 grid max-w-6xl gap-6 px-5 sm:px-8 md:grid-cols-3"
      >
        {TESTIMONIALS.map((t) => (
          <figure
            key={t.name}
            className={`flex flex-col rounded-2xl p-7 ${
              t.featured
                ? "bg-white text-ink shadow-2xl md:-translate-y-4"
                : "border border-white/10 bg-white/5 text-white/90 backdrop-blur"
            }`}
          >
            <svg
              width="34"
              height="34"
              viewBox="0 0 24 24"
              fill="none"
              className={t.featured ? "text-brand" : "text-accent"}
            >
              <path
                d="M10 8c-3 0-5 2-5 5s2 4 4 4 3-1 3-3-1-3-3-3c0-2 1-3 3-3V8h-2Zm9 0c-3 0-5 2-5 5s2 4 4 4 3-1 3-3-1-3-3-3c0-2 1-3 3-3V8h-2Z"
                fill="currentColor"
              />
            </svg>
            <blockquote className="mt-4 flex-1 text-sm leading-relaxed">
              {t.quote}
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold ${
                  t.featured
                    ? "bg-lavender-100 text-brand"
                    : "bg-white/10 text-white"
                }`}
              >
                {t.initials}
              </span>
              <span>
                <span
                  className={`block text-sm font-semibold ${
                    t.featured ? "text-ink" : "text-white"
                  }`}
                >
                  {t.name}
                </span>
                <span
                  className={`block text-xs ${
                    t.featured ? "text-muted" : "text-white/50"
                  }`}
                >
                  {t.role}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
