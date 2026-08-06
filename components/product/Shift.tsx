import { shift } from "@/content/product-page";

export default function Shift() {
  return (
    <section id="shift" data-header-theme="light" className="bg-lavender-50 py-16 sm:py-20">
      <div data-reveal className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 className="mx-auto max-w-2xl text-center font-serif text-2xl font-semibold leading-tight text-ink sm:text-3xl">
          {shift.heading}
        </h2>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-0 sm:overflow-hidden sm:rounded-2xl">
          {/* Left: the usual way */}
          <div className="rounded-2xl bg-white p-6 sm:rounded-none sm:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-muted">
              The usual way
            </p>
            <ul className="mt-4 space-y-4">
              {shift.rows.map((r) => (
                <li key={r.before} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lavender-200 text-muted">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M6 6l12 12M18 6L6 18"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <span className="text-sm text-muted">{r.before}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: with Unicrore */}
          <div className="rounded-2xl bg-brand-700 p-6 sm:rounded-none sm:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-accent-soft">
              With Unicrore
            </p>
            <ul className="mt-4 space-y-4">
              {shift.rows.map((r) => (
                <li key={r.after} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/15 text-white">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 12l4 4 10-10"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-sm text-white/90">{r.after}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
