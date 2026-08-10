"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const NAV = [
  { label: "Calculator", href: "/#solutions" },
  { label: "Products", href: "/product" },
  { label: "About Us", href: "/#footer" },
];

/**
 * Which color a page section wants the floating header to wear as it passes
 * over it — set via `data-header-theme="dark" | "light"` on the section.
 */
type HeaderTheme = "dark" | "light";

/** Probe point (px from viewport top) — kept inside the header's vertical
 *  band across breakpoints so we can tell which section sits behind it. */
const PROBE_Y = 40;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<HeaderTheme>("dark");
  const pathname = usePathname();

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-header-theme]"),
    );
    if (sections.length === 0) return;

    const updateTheme = () => {
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= PROBE_Y && rect.bottom > PROBE_Y) {
          const value = section.dataset.headerTheme;
          setTheme(value === "light" ? "light" : "dark");
          return;
        }
      }
    };

    updateTheme();
    window.addEventListener("scroll", updateTheme, { passive: true });
    window.addEventListener("resize", updateTheme);
    return () => {
      window.removeEventListener("scroll", updateTheme);
      window.removeEventListener("resize", updateTheme);
    };
  }, []);

  const isLight = theme === "light";

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
        <div
          className={`flex items-center justify-between rounded-2xl bg-white/[0.05] px-4 py-2.5 backdrop-blur-md transition-colors sm:px-6 border ${
            isLight ? "border-black/10" : "border-white/20"
          }`}
        >
          <Link href="/#home" aria-label="Unicrore home">
            <Logo variant={isLight ? "brand" : "light"} />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => {
              // Only page links (no "#") can be "current" — anchors on the
              // homepage aren't a persistent location the way a route is.
              const isActive = !item.href.includes("#") && pathname === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? isLight
                        ? "bg-brand-700/10 text-brand-700"
                        : "bg-white/15 text-white"
                      : isLight
                        ? "text-brand-700/80 hover:text-brand-700"
                        : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href="https://app.firstock.in/login"
              className="rounded-full border border-black/10 bg-white px-5 py-2 text-sm font-semibold text-ink transition hover:bg-white/90"
            >
              Login
            </a>
            <a
              href="https://signup.firstock.in/?p=usllp"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand rounded-full px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:brightness-110"
            >
              Open Demat Account
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors md:hidden ${
              isLight ? "bg-brand-700/10 text-brand-700" : "bg-white/10 text-white"
            }`}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              {open ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="mx-4 mt-2 rounded-2xl border border-white/10 bg-hero-via/95 p-4 backdrop-blur md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV.map((item) => {
              const isActive = !item.href.includes("#") && pathname === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive ? "bg-white/15 text-white" : "text-white/85 hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="mt-2 flex gap-2">
              <a
                href="https://app.firstock.in/login"
                className="flex-1 rounded-full border border-black/10 bg-white px-4 py-2 text-center text-sm font-semibold text-ink"
              >
                Login
              </a>
              <a
                href="https://signup.firstock.in/?p=usllp"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand flex-1 rounded-full px-4 py-2 text-center text-sm font-semibold text-white"
              >
                Sign Up
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
