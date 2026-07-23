const SEGMENTS = [
  { label: "Mutual Funds", icon: "M4 18V9m5 9V5m5 13v-7m5 7V8" },
  { label: "Stocks", icon: "M3 17l6-6 4 4 7-8" },
  { label: "Insurance", icon: "M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z" },
  { label: "Bonds", icon: "M4 6h16M4 12h16M4 18h10" },
  { label: "Fixed Deposits", icon: "M3 10h18M5 10V7a2 2 0 012-2h10a2 2 0 012 2v3M4 10v8h16v-8" },
  { label: "NPS & More", icon: "M12 4v16m-8-8h16" },
];

export default function Products() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        {/* Left copy */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            Wide-range of financial products
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            Mutual Funds, Stocks,
            <br /> Insurance &amp; More
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            Our platform houses 5000+ financial products across mutual funds,
            stocks, fixed deposits, bonds, insurance, PMS, and NPS. There&apos;s
            a product for every need and life stage — so you never miss a chance
            to strengthen your client relationships and grow their wealth.
          </p>
          <ul className="mt-7 grid grid-cols-2 gap-3 text-sm font-medium text-ink">
            {SEGMENTS.map((s) => (
              <li key={s.label} className="flex items-center gap-2">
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
                {s.label}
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
  const radius = 138;
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">
      {/* Dashed ring */}
      <div className="absolute inset-6 rounded-full border-2 border-dashed border-lavender-200" />
      <div className="absolute inset-16 rounded-full bg-lavender-50" />

      {/* Center */}
      <div className="relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-full bg-gradient-to-br from-hero-from via-hero-via to-hero-to text-center shadow-2xl shadow-brand/30">
        <span className="font-serif text-lg font-semibold text-white">
          unicrore
        </span>
        <span className="mt-1 text-[10px] uppercase tracking-wide text-white/50">
          One Platform
        </span>
      </div>

      {/* Segment nodes */}
      {SEGMENTS.map((s, i) => {
        const angle = (i / SEGMENTS.length) * 2 * Math.PI - Math.PI / 2;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        return (
          <div
            key={s.label}
            className="absolute flex flex-col items-center gap-1.5"
            style={{
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-lavender-200 bg-white text-brand shadow-md shadow-brand/10">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d={s.icon}
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="whitespace-nowrap text-[11px] font-semibold text-ink">
              {s.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
