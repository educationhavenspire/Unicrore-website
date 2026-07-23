const FEATURES = [
  {
    tag: "Research, Operations and Marketing support",
    title: "Dedicated Support & Training",
    body: "Not only will you get a dedicated relationship manager to meet your operational and service requests, but you also get access to training programmes to upskill yourself along with content and marketing support to service your business.",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
        <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M4 19a5 5 0 0 1 10 0M16 6a3 3 0 0 1 0 6M15 19a5 5 0 0 1 5-3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    tag: "App for your clients",
    title: "Instant Tracking & Updates",
    body: "Your clients get access to a seamless, designed investment app to track their portfolios. That means, there are no more late-night calls asking you — Hey, is my portfolio up or down today?",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
        <rect
          x="7"
          y="3"
          width="10"
          height="18"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M9 7l2 2 4-4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    tag: "Helping partners grow",
    title: "Partner Training & Development",
    body: "Not only will you get a dedicated relationship manager to meet your operational and service requests, but you also get access to training programmes to upskill yourself along with content and marketing support to service your business.",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
        <path
          d="M6 12l4 4 8-9"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3 15a9 9 0 1 1 3 4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export default function Partners() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="text-center font-serif text-3xl font-semibold text-ink sm:text-4xl">
          Our partners are our foremost priority
        </h2>

        <div className="mt-14 space-y-6">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className={`grid items-center gap-8 rounded-3xl border border-lavender-200 bg-lavender-50 p-8 sm:p-10 md:grid-cols-2 ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Illustration */}
              <div className="flex justify-center">
                <div className="flex h-40 w-full max-w-xs items-center justify-center rounded-2xl bg-gradient-to-br from-lavender-100 to-lavender-200">
                  <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white text-brand shadow-lg shadow-brand/10">
                    {f.icon}
                  </span>
                </div>
              </div>

              {/* Text */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                  {f.tag}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-ink">
                  {f.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {f.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
