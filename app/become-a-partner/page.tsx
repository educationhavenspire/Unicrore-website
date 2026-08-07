import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Unicrore — Become a Partner",
  description:
    "Advanced tech, product research, learning and marketing support, and a dedicated relationship manager for MFDs and independent financial advisors who partner with Unicrore.",
};

const BENEFITS = [
  {
    title: "Advanced tech",
    body: "A platform built specifically for distribution — not a generic CRM bolted onto a broking terminal.",
  },
  {
    title: "Product research",
    body: "Our research team does the category-level groundwork so you can spend your time with clients, not spreadsheets.",
  },
  {
    title: "Learning & marketing support",
    body: "Content and training to keep your own knowledge current, plus marketing support to help you find and keep clients.",
  },
  {
    title: "A dedicated relationship manager",
    body: "One person who knows your book and answers the phone — for operational and service requests alike.",
  },
];

export default function BecomeAPartnerPage() {
  return (
    <PageShell title="Become a Partner" eyebrow="Company">
      <p>
        Unicrore is built for distributors, not just investors. If you&apos;re
        an MFD or independent financial advisor looking for a platform that
        handles the technology and back-office work so you can focus on
        growing your practice, we&apos;d like to talk.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {BENEFITS.map((b) => (
          <div
            key={b.title}
            className="rounded-2xl border border-lavender-200 bg-lavender-50 p-5"
          >
            <h3 className="text-sm font-semibold text-ink">{b.title}</h3>
            <p className="mt-1.5 text-sm text-muted">{b.body}</p>
          </div>
        ))}
      </div>
      <a
        href="https://tally.so/r/Ekgell"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/20 transition hover:brightness-110"
      >
        Start the conversation
      </a>
    </PageShell>
  );
}
