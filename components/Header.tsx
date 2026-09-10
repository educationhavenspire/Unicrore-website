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

/** Haven Ark, the learning platform — a separate deploy on its own
 *  subdomain, so it's an external link rather than a route. */
const LMS_URL = "https://lms.unicrore.com";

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

  // Close the mobile menu whenever the route changes (e.g. tapping a link
  // that navigates rather than just scrolling to an anchor on this page).
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll and allow Escape to close while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isLight = theme === "light";

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
        <div
          className={`flex items-center justify-between rounded-2xl bg-white/[0.05] px-4 py-2.5 backdrop-blur-md transition-colors sm:px-6 border ${
            isLight ? "border-black/10" : "border-white/20"
          }`}
        >
          <Link href="/#home" aria-label="Unicrore home">
            <Logo variant={isLight ? "brand" : "light"} />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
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
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={LMS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${
                isLight
                  ? "border-brand-700/25 text-brand-700 hover:border-brand-700/50 hover:bg-brand-700/5"
                  : "border-white/25 text-white hover:border-white/50 hover:bg-white/10"
              }`}
            >
              Learn Markets
            </a>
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

          {/* Mobile toggle — three bars morph into an X */}
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className={`relative inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors lg:hidden ${
              isLight ? "bg-brand-700/10 text-brand-700" : "bg-white/10 text-white"
            }`}
          >
            <span
              className={`absolute h-[1.5px] w-4 bg-current transition-all duration-300 ease-out ${
                open ? "translate-y-0 rotate-45" : "-translate-y-[5px] rotate-0"
              }`}
            />
            <span
              className={`absolute h-[1.5px] w-4 bg-current transition-all duration-200 ease-out ${
                open ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"
              }`}
            />
            <span
              className={`absolute h-[1.5px] w-4 bg-current transition-all duration-300 ease-out ${
                open ? "translate-y-0 -rotate-45" : "translate-y-[5px] rotate-0"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu backdrop — dims the page and closes the menu on tap */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 -z-10 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile menu — height-animated so it slides open/closed smoothly */}
      <div
        id="mobile-menu"
        className={`mx-4 grid transition-[grid-template-rows] duration-300 ease-out lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <nav
            inert={!open}
            className={`mt-2 flex flex-col gap-1 rounded-2xl border border-white/10 bg-hero-via/95 p-4 backdrop-blur transition-all duration-300 ease-out ${
              open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
            }`}
          >
            <div className="flex gap-2">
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
            <a
              href={LMS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-full border border-white/25 px-4 py-2 text-center text-sm font-semibold text-white"
            >
              Learn Markets
            </a>
            <div className="my-2 h-px bg-white/10" />
            {NAV.map((item) => {
              const isActive = !item.href.includes("#") && pathname === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive ? "bg-white/15 text-white" : "text-white/85 hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
