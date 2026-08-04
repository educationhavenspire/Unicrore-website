"use client";

import { useState } from "react";
import Logo from "./Logo";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "Our Solutions", href: "#solutions", caret: true },
  { label: "About Us", href: "#about" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-2.5 backdrop-blur-md sm:px-6">
          <Logo variant="light" />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 md:flex">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="inline-flex items-center gap-1 text-sm font-medium text-white/80 transition hover:text-white"
              >
                {item.label}
                {item.caret && (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M6 9l6 6 6-6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </a>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href="https://app.firstock.in/login"
              className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-ink transition hover:bg-white/90"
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white md:hidden"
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
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/85 hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex gap-2">
              <a
                href="#login"
                className="flex-1 rounded-full bg-white px-4 py-2 text-center text-sm font-semibold text-ink"
              >
                Login
              </a>
              <a
                href="https://signup.firstock.in/"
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
