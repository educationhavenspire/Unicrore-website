import { faq } from "@/content/product-page";

// "What does it cost?" is deliberately absent — fee structure is a launch
// blocker per spec section 15 item 2 and must not be invented. FAQPage
// structured data below only ever covers the finalised answers here.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

export default function ProductFAQ() {
  return (
    <section id="faq" data-header-theme="light" className="bg-white py-16 sm:py-20">
      <div data-reveal className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-brand">
          You ask, we answer
        </p>
        <h2 className="mt-2 text-center font-serif text-2xl font-semibold text-ink sm:text-3xl">
          Frequently asked questions
        </h2>

        <div className="mt-8 divide-y divide-lavender-200 rounded-2xl border border-lavender-200">
          {faq.map((f, i) => (
            <details
              key={f.q}
              data-analytics="faq_open"
              open={i === 0}
              className="group p-5 sm:p-6"
            >
              <summary className="flex cursor-pointer list-none items-start gap-4 marker:content-none">
                <span className="shrink-0 font-serif text-sm font-semibold text-brand/40 sm:text-base">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex flex-1 items-center justify-between gap-4 text-sm font-semibold text-ink sm:text-base">
                  {f.q}
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="shrink-0 text-brand transition-transform group-open:rotate-45"
                  >
                    <path
                      d="M12 5v14M5 12h14"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </summary>
              <p className="mt-3 pl-[2.1rem] text-sm leading-relaxed text-muted sm:pl-10">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </section>
  );
}
