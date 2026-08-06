import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = { title: "Unicrore — Holiday Calendar" };

export default function HolidayCalendarPage() {
  return (
    <PageShell title="Holiday Calendar" eyebrow="Utilities">
      <p>
        Trading and settlement holidays follow the exchange calendar
        published by NSE and BSE, and can change year to year. We&apos;re
        working on mirroring the current list here — until then, the
        exchanges&apos; own circulars are the authoritative source.
      </p>
      {/* Linking to the NSE homepage rather than a guessed deep-link path —
          couldn't verify the exact holiday-list URL (nseindia.com blocks
          automated fetches), and a wrong deep link is worse than none. */}
      <a
        href="https://www.nseindia.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition hover:text-brand-700"
      >
        Visit NSE for the current trading holiday list
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 12h14M13 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </PageShell>
  );
}
