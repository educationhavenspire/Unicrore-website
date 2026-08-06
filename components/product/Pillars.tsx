import { pillars } from "@/content/product-page";

export default function Pillars() {
  return (
    <section id="pillars" data-header-theme="light" className="bg-white py-16 sm:py-20">
      <div data-reveal className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border-l-2 border-brand bg-lavender-50 p-7"
            >
              <h3 className="font-serif text-xl font-semibold text-ink">
                {p.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
