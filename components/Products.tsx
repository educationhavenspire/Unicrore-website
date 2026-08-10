import Image from "next/image";
import { heroChecklist } from "@/content/product-page";

export default function Products() {
  return (
    <section id="products" data-header-theme="light" className="bg-white py-10 sm:py-12">
      <div
        data-reveal
        className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2"
      >
        {/* Left copy — moved here from the Hero checklist panel; same
            content, this is just where it lives now. */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            {heroChecklist.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {heroChecklist.heading}
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            {heroChecklist.body}
          </p>
          <ul className="mt-7 grid grid-cols-2 gap-3 text-sm font-medium text-ink">
            {heroChecklist.items.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-lavender-100 text-brand">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12l4 4 10-10"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Right wheel */}
        <ProductWheel />
      </div>
    </section>
  );
}

function ProductWheel() {
  return (
    <div className="mx-auto w-full max-w-md">
      <Image
        src="/product-wheel.png"
        alt="Unicrore curated portfolio wheel — ETF portfolios, SIP/SWP, equity gold and liquid, quarterly rebalancing, financial planning and tax consultation"
        width={1254}
        height={1254}
        sizes="448px"
        className="mx-auto h-auto w-full object-contain"
      />
    </div>
  );
}
