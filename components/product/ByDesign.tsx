import { byDesign } from "@/content/product-page";

export default function ByDesign() {
  return (
    <section id="design" data-header-theme="light" className="bg-white py-16 sm:py-20">
      <div data-reveal className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="rounded-2xl bg-lavender-50 p-7 sm:p-12">
          <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
            {byDesign.heading}
          </h2>
          <div className="mt-7 grid gap-6 sm:grid-cols-3">
            {byDesign.items.map((item) => (
              <p key={item.title} className="text-sm leading-relaxed text-muted">
                <span className="font-semibold text-ink">{item.title}</span>{" "}
                {item.body}
              </p>
            ))}
          </div>
          <p className="mt-8 font-serif text-lg font-bold leading-snug text-brand-700 sm:text-xl">
            {byDesign.closing}
          </p>
        </div>
      </div>
    </section>
  );
}
