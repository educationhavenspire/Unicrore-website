import Image from "next/image";

const FEATURES = [
  {
    tag: "Research, Operations and Marketing support",
    title: "Dedicated Support & Training",
    body: "Not only will you get a dedicated relationship manager to meet your operational and service requests, but you also get access to training programmes to upskill yourself along with content and marketing support to service your business.",
    image: "/Container.png",
  },
  {
    tag: "App for your associates",
    title: "Instant Tracking & Updates",
    body: "Your associates get access to a seamless, designed investment app to track their portfolios. That means, there are no more late-night calls asking you — Hey, is my portfolio up or down today?",
    image: "/unicore-partnership.png",
  },
  {
    tag: "Helping partners grow",
    title: "Partner Training & Development",
    body: "Not only will you get a dedicated relationship manager to meet your operational and service requests, but you also get access to training programmes to upskill yourself along with content and marketing support to service your business.",
    image: "/portfolio-app.png",
  },
];

export default function Partners() {
  return (
    <section data-header-theme="light" className="bg-white py-16 sm:py-20">
      <div data-reveal className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="text-center font-serif text-3xl font-semibold text-ink sm:text-4xl">
          Our partners are our foremost priority
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="flex flex-col rounded-3xl border border-lavender-200 bg-lavender-50 p-6 sm:p-8"
            >
              {/* Illustration */}
              <div className="relative mx-auto mb-4 h-48 w-full">
                <Image
                  src={f.image}
                  alt={f.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-contain"
                />
              </div>

              {/* Text */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                  {f.tag}
                </p>
                <h3 className="mt-2 font-serif text-lg font-semibold text-ink">
                  {f.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-muted">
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
