import { Blob, DotPattern } from "./Decor";

const CARDS = [
  {
    key: "instagram",
    platform: "Followers",
    value: "2.5L+",
    label: "Followers",
    cta: "Follow us",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
      </svg>
    ),
    iconClass: "bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af]",
  },
  {
    key: "whatsapp",
    platform: "Community",
    value: "3.05L+",
    label: "Join Community",
    cta: "Join Community",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.5A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.2 1.2-1.7 1.2-.4 0-1 .1-3.3-.9-2.7-1.2-4.4-4-4.5-4.2-.1-.2-1-1.4-1-2.6 0-1.2.6-1.8.9-2 .2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.5c-.1.2-.3.3-.1.6.1.3.7 1.1 1.4 1.8 1 .8 1.7 1.1 2 1.2.2.1.4.1.5-.1l.7-.8c.2-.2.3-.2.6-.1l1.9.9c.2.1.4.2.5.3.1.2.1.6-.1 1.2Z" />
      </svg>
    ),
    iconClass: "bg-gradient-to-br from-[#25d366] to-[#128c7e]",
  },
];

export default function Community() {
  return (
    <section className="relative overflow-hidden bg-lavender-50 py-16 sm:py-20">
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
        className="relative mx-auto max-w-3xl px-5 text-center sm:px-8"
      >
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">
          Join Unicrore Community
        </p>
        <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
          Join 1 Cr+ Indians Who Trade
          <br className="hidden sm:block" /> Smarter with Unicrore
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {CARDS.map((c) => (
            <div
              key={c.key}
              className="group rounded-2xl border border-lavender-200 bg-white p-8 text-center shadow-sm transition hover:shadow-lg hover:shadow-brand/10"
            >
              <div
                className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl text-white ${c.iconClass}`}
              >
                {c.icon}
              </div>
              <div className="mt-5 text-4xl font-bold text-ink">
                {c.value}
              </div>
              <div className="mt-1 text-sm font-medium text-muted">
                {c.platform}
              </div>
              <a
                href="https://www.instagram.com/unicrore/"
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
