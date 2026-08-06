import { experts } from "@/content/product-page";

// No booking API is wired up yet (spec section 15, item 8), so both cards
// route to the same request form the rest of the site already uses for
// lead capture, rather than a bespoke local form with nothing to submit to.
const REQUEST_URL = "https://tally.so/r/Ekgell";

export default function ExpertAccess() {
  return (
    <section id="experts" data-header-theme="light" className="bg-white py-16 sm:py-20">
      <div data-reveal className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
          {experts.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {experts.body}
        </p>

        <div className="mt-10 grid gap-5 text-left sm:grid-cols-2">
          {experts.roles.map((r) => (
            <div
              key={r.role}
              className="rounded-2xl border border-lavender-200 bg-lavender-50 p-7"
            >
              <h3 className="text-base font-semibold text-ink">{r.role}</h3>
              <p className="mt-1.5 text-sm text-muted">{r.help}</p>
              <a
                href={REQUEST_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics="booking_click"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition hover:text-brand-700"
              >
                {experts.cta}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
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
          ))}
        </div>
      </div>
    </section>
  );
}
