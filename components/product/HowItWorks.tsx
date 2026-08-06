import { howItWorks } from "@/content/product-page";

export default function HowItWorks() {
  return (
    <section id="how" data-header-theme="light" className="bg-white py-16 sm:py-20">
      <div data-reveal className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="text-center font-serif text-2xl font-semibold text-ink sm:text-3xl">
          How it works
        </h2>

        {/* Mobile: vertical timeline */}
        <div className="relative mt-10 space-y-8 sm:hidden">
          <div className="absolute bottom-5 left-5 top-5 z-0 w-px bg-lavender-200" />
          {howItWorks.map((s, i) => (
            <div key={s.title} className="relative z-10 flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                {i + 1}
              </span>
              <div className="pt-1.5">
                <h3 className="text-base font-semibold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.body}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: horizontal four-up */}
        <div className="relative mt-14 hidden sm:grid sm:grid-cols-4 sm:gap-8">
          <div className="absolute left-[12.5%] right-[12.5%] top-6 z-0 h-px bg-lavender-200" />
          {howItWorks.map((s, i) => (
            <div key={s.title} className="relative z-10 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand text-base font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 text-base font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
