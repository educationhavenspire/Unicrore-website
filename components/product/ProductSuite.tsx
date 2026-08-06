import { suite } from "@/content/product-page";

export default function ProductSuite() {
  const live = suite.items.filter((i) => i.state === "live");
  const planned = suite.items.filter((i) => i.state === "planned");

  return (
    <section id="suite" data-header-theme="light" className="bg-lavender-50 py-16 sm:py-20">
      <div data-reveal className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <h2 className="font-serif text-xl font-semibold text-ink sm:text-2xl">
              {suite.heading}
            </h2>
            <div className="mt-5 space-y-3">
              {live.map((i) => (
                <div
                  key={i.item}
                  className="rounded-2xl border border-lavender-200 bg-white p-5"
                >
                  <h3 className="text-base font-semibold text-ink">{i.item}</h3>
                  <p className="mt-1 text-sm text-muted">{i.descriptor}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-serif text-xl font-semibold text-ink sm:text-2xl">
              {suite.headingSecondary}
            </h2>
            <div className="mt-5 space-y-3">
              {planned.map((i) => (
                <div
                  key={i.item}
                  aria-disabled="true"
                  className="rounded-2xl border border-lavender-200 bg-white p-5 opacity-[0.55]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-ink">{i.item}</h3>
                    <span className="shrink-0 rounded-full bg-lavender-200 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-muted">
                      Coming soon
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted">{i.descriptor}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-sm font-medium text-ink sm:text-base">
          {suite.closing}
        </p>
      </div>
    </section>
  );
}
