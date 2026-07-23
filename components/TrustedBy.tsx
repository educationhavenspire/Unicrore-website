// Placeholder wordmarks — swap for real publication logos when available.
const LOGOS = [
  "DH",
  "mint",
  "Business Standard",
  "ANANDA",
  "NEWS18",
  "FIRSTPOST",
  "The Financial Express",
  "echo",
];

export default function TrustedBy() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-hero-from via-hero-via to-hero-to px-6 py-10 sm:px-12">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
            Trusted &amp; Featured In
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
            {LOGOS.map((name) => (
              <span
                key={name}
                className="font-serif text-lg font-semibold text-white/70 grayscale transition hover:text-white"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
