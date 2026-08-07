import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Unicrore — Holiday Calendar",
  description:
    "NSE and BSE trading holidays for 2026 — the dates equity markets are closed for trading and settlement.",
};

// 2026 equity-segment trading holidays, cross-checked against two independent
// exchange-calendar sources (nseindia.com itself blocks automated fetches, so
// this can't be verified against the primary source directly). Re-verify
// against NSE's own circular each year — a wrong date here is worse than a
// missing one.
const HOLIDAYS_2026: { date: string; day: string; occasion: string }[] = [
  { date: "26 Jan", day: "Monday", occasion: "Republic Day" },
  { date: "3 Mar", day: "Tuesday", occasion: "Holi" },
  { date: "26 Mar", day: "Thursday", occasion: "Shri Ram Navami" },
  { date: "31 Mar", day: "Tuesday", occasion: "Shri Mahavir Jayanti" },
  { date: "3 Apr", day: "Friday", occasion: "Good Friday" },
  { date: "14 Apr", day: "Tuesday", occasion: "Dr. Baba Saheb Ambedkar Jayanti" },
  { date: "1 May", day: "Friday", occasion: "Maharashtra Day" },
  { date: "28 May", day: "Thursday", occasion: "Bakri Eid" },
  { date: "26 Jun", day: "Friday", occasion: "Moharram" },
  { date: "14 Sep", day: "Monday", occasion: "Ganesh Chaturthi" },
  { date: "2 Oct", day: "Friday", occasion: "Mahatma Gandhi Jayanti" },
  { date: "20 Oct", day: "Tuesday", occasion: "Dussehra" },
  { date: "10 Nov", day: "Tuesday", occasion: "Diwali — Balipratipada" },
  { date: "24 Nov", day: "Tuesday", occasion: "Prakash Gurpurb Sri Guru Nanak Dev" },
  { date: "25 Dec", day: "Friday", occasion: "Christmas" },
];

export default function HolidayCalendarPage() {
  return (
    <PageShell title="Holiday Calendar" eyebrow="Utilities">
      <p>
        NSE and BSE equity markets are closed for trading and settlement on
        the following dates in 2026, in addition to all Saturdays and
        Sundays.
      </p>

      <div className="overflow-hidden rounded-2xl border border-lavender-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-lavender-50 text-xs font-semibold uppercase tracking-wide text-brand">
            <tr>
              <th className="px-4 py-3 sm:px-5">Date</th>
              <th className="px-4 py-3 sm:px-5">Day</th>
              <th className="px-4 py-3 sm:px-5">Occasion</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-lavender-200">
            {HOLIDAYS_2026.map((h) => (
              <tr key={h.date}>
                <td className="px-4 py-3 font-medium text-ink sm:px-5">{h.date}</td>
                <td className="px-4 py-3 text-muted sm:px-5">{h.day}</td>
                <td className="px-4 py-3 text-ink sm:px-5">{h.occasion}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-muted">
        A special Muhurat Trading session is held on Diwali Laxmi Pujan (8
        Nov 2026, a Sunday) — timings are announced separately by the
        exchanges closer to the date.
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
        Visit NSE for the official, up-to-date holiday circular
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
