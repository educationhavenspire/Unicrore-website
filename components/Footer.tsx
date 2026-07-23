import Logo from "./Logo";
import { DotPattern } from "./Decor";

const COLUMNS = [
  {
    title: "Company",
    links: ["About Us", "Our Solutions", "Careers", "Partner With Us", "Blog"],
  },
  {
    title: "Quick Links",
    links: ["Mutual Funds", "Stocks", "Insurance", "Calculator", "Pricing"],
  },
  {
    title: "Legal",
    links: [
      "Privacy Policy",
      "Terms & Conditions",
      "Refund Policy",
      "Disclaimer",
      "Contact Us",
    ],
  },
];

const SOCIALS = [
  {
    name: "Instagram",
    path: "M3 3h18v18H3zM12 8a4 4 0 100 8 4 4 0 000-8zM17.5 6.5h.01",
  },
  { name: "Facebook", path: "M14 8h3V4h-3a4 4 0 00-4 4v2H7v4h3v6h4v-6h3l1-4h-4V8z" },
  { name: "Twitter", path: "M22 5c-.8.4-1.6.6-2.5.8A4 4 0 0021 4a8 8 0 01-2.5 1A4 4 0 0012 8v1A9 9 0 013 5s-4 9 5 13a9 9 0 01-6 2c9 5 20 0 20-12v-.5A6 6 0 0022 5z" },
  {
    name: "LinkedIn",
    path: "M4 4h4v16H4zM6 2a2 2 0 100 4 2 2 0 000-4zM12 8h4v2a4 4 0 014-2c3 0 4 2 4 5v7h-4v-6c0-1.5-.5-2.5-2-2.5S16 12.5 16 14v6h-4z",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-hero-via to-ink-900 text-white">
      <DotPattern className="pointer-events-none absolute right-6 top-10 h-32 w-48 text-white/[0.05]" />

      {/* Wave decoration */}
      <svg
        className="pointer-events-none absolute bottom-0 left-0 h-40 w-full opacity-30"
        viewBox="0 0 1200 200"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <path
            key={i}
            d={`M0 ${140 + i * 12} C 300 ${90 + i * 12}, 900 ${
              190 + i * 6
            }, 1200 ${120 + i * 12}`}
            stroke="#a875f0"
            strokeWidth="1"
            opacity={0.4 - i * 0.06}
          />
        ))}
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Logo variant="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              Everything you need to grow your mutual fund distribution business —
              tech, products, research, learning, and full support.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href="#"
                  aria-label={s.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition hover:bg-brand hover:text-white"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d={s.path}
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white">{col.title}</h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-white/55 transition hover:text-white"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* App download */}
        <div className="mt-12 flex flex-col items-start gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-semibold text-white">
              Download Unicrore App
            </div>
            <div className="mt-3 flex gap-3">
              <StoreBadge store="Google Play" />
              <StoreBadge store="App Store" />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2025 Unicrore Technologies Pvt. Ltd. All rights reserved.
          </p>
          <p>
            Mutual fund investments are subject to market risks. Read all
            scheme-related documents carefully.
          </p>
        </div>
      </div>
    </footer>
  );
}

function StoreBadge({ store }: { store: string }) {
  return (
    <a
      href="#"
      className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 transition hover:bg-white/10"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white">
        <path d="M3 3l14 9-14 9V3z" opacity="0.9" />
      </svg>
      <span className="leading-tight">
        <span className="block text-[9px] text-white/50">Get it on</span>
        <span className="block text-xs font-semibold text-white">{store}</span>
      </span>
    </a>
  );
}
