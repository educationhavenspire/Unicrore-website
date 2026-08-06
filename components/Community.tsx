import Image from "next/image";
import { Blob, DotPattern } from "./Decor";

const CARDS = [
  {
    key: "instagram",
    platform: "Followers",
    value: "2.5L+",
    cta: "Follow us",
    href: "https://www.instagram.com/unicrore/",
    iconSrc: "/instagram-icon.png",
    iconScale: "",
  },
  {
    key: "whatsapp",
    platform: "Community",
    value: "3.05L+",
    cta: "Join Community",
    href: "https://www.instagram.com/unicrore/",
    iconSrc: "/whatsapp-icon.png",
    iconScale: "",
  },
  {
    key: "youtube",
    platform: "YouTube",
    value: null,
    cta: "Subscribe",
    href: "https://www.youtube.com/@unicrore",
    iconSrc: "/youtube-icon.png",
    // Measured: the mark fills 99.8% of the canvas width but only 69.9% of
    // its height (it's letterboxed, unlike the edge-to-edge Instagram/
    // WhatsApp badges) — scaling up by 100/69.9 and letting the container
    // clip the overflow crops that padding away so all three read as the
    // same size.
    iconScale: "scale-[1.43]",
  },
];

export default function Community() {
  return (
    <section
      data-header-theme="light"
      className="relative overflow-hidden bg-lavender-50 py-16 sm:py-20"
    >
      <Blob
        data-parallax="0.08"
        className="pointer-events-none absolute -right-20 -top-16 h-64 w-64 text-lavender-200/60"
      />
      <DotPattern
        data-parallax="-0.06"
        className="pointer-events-none absolute bottom-6 left-4 h-32 w-40 text-brand/10"
      />
      <div
        data-reveal
        className="relative mx-auto max-w-4xl px-5 text-center sm:px-8"
      >
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">
          Join Unicrore Community
        </p>
        <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
          Join 1 Cr+ Indians Who Trade
          <br className="hidden sm:block" /> Smarter with Unicrore
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {CARDS.map((c) => (
            <div
              key={c.key}
              className="group rounded-2xl border border-lavender-200 bg-white p-8 text-center shadow-sm transition hover:shadow-lg hover:shadow-brand/10"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl">
                <Image
                  src={c.iconSrc}
                  alt={`${c.key} icon`}
                  width={64}
                  height={64}
                  className={`h-full w-full object-cover ${c.iconScale}`}
                />
              </div>
              {c.value ? (
                <>
                  <div className="mt-5 text-4xl font-bold text-ink">
                    {c.value}
                  </div>
                  <div className="mt-1 text-sm font-medium text-muted">
                    {c.platform}
                  </div>
                </>
              ) : (
                <div className="mt-5 text-2xl font-bold text-ink">
                  {c.platform}
                </div>
              )}
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition group-hover:gap-2.5"
              >
                {c.cta}
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
