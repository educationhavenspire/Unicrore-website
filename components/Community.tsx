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
    href: "https://wa.me/919524433702",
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

        <div className="mt-12 grid grid-cols-3 divide-x divide-lavender-200 overflow-hidden rounded-xl border border-lavender-200 bg-white shadow-sm sm:gap-6 sm:divide-x-0 sm:overflow-visible sm:rounded-none sm:border-none sm:bg-transparent sm:shadow-none">
          {CARDS.map((c) => (
            <div
              key={c.key}
              className="group p-3 text-center transition hover:bg-lavender-50 sm:rounded-2xl sm:border sm:border-lavender-200 sm:bg-white sm:p-8 sm:shadow-sm sm:hover:bg-white sm:hover:shadow-lg sm:hover:shadow-brand/10"
            >
              <div className="mx-auto flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl sm:h-14 sm:w-14 sm:rounded-2xl">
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
                  <div className="mt-2.5 text-lg font-bold text-ink sm:mt-5 sm:text-4xl">
                    {c.value}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-muted sm:mt-1 sm:text-sm">
                    {c.platform}
                  </div>
                </>
              ) : (
                <div className="mt-2.5 text-sm font-bold text-ink sm:mt-5 sm:text-2xl">
                  {c.platform}
                </div>
              )}
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-brand transition group-hover:gap-2 sm:mt-5 sm:gap-1.5 sm:text-sm sm:group-hover:gap-2.5"
              >
                {c.cta}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-3 w-3 shrink-0 sm:h-[15px] sm:w-[15px]"
                >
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
