import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Unicrore — Fund Transfer",
  description:
    "Manage deposits and withdrawals directly through your Firstock demat account — Unicrore never holds or moves client funds.",
};

export default function FundTransferPage() {
  return (
    <PageShell title="Fund Transfer" eyebrow="Support">
      <p>
        Since your funds are held in a demat account with our broking
        partner, Firstock Broking Private Limited, deposits and withdrawals
        are managed directly from your Firstock account — Unicrore never
        holds or moves client money itself.
      </p>
      <p>
        Log in to add funds for a one-time investment or SIP, or to withdraw
        from an existing holding. Holdings are yours and can be sold or
        transferred at any time, subject to normal settlement timelines and
        any applicable exit load or tax.
      </p>
      <a
        href="https://app.firstock.in/login"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/20 transition hover:brightness-110"
      >
        Go to your Firstock account
      </a>
    </PageShell>
  );
}
