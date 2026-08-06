import { trust } from "@/content/product-page";

// Distribution (ARN), Depository (DP name/ID) and Advisory (RIA) rows are
// intentionally omitted — those registrations are pending/not held (spec
// section 15, items 3 and 5), and the spec is explicit that a registration
// applied for but not granted must not be displayed in any wording.
export default function TrustCredentials() {
  return (
    <section id="trust" data-header-theme="dark" className="bg-ink-900 py-16 sm:py-20">
      <div data-reveal className="mx-auto max-w-4xl px-5 sm:px-8">
        <h2 className="font-serif text-2xl font-semibold text-white sm:text-3xl">
          {trust.heading}
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
          {trust.body}
        </p>

        <dl className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03]">
          {trust.credentials.map((c) => (
            <div key={c.label} className="grid gap-1 p-5 sm:grid-cols-[160px_1fr] sm:gap-6 sm:p-6">
              <dt className="text-xs font-bold uppercase tracking-wide text-accent-soft">
                {c.label}
              </dt>
              <dd className="text-sm leading-relaxed text-white/85">{c.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
