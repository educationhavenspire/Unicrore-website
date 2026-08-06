import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = { title: "Unicrore — Downloads" };

const CATEGORIES = [
  "KYC and account forms",
  "Nomination forms",
  "Bank mandate / NACH forms",
  "Contract notes and statements",
];

export default function DownloadsPage() {
  return (
    <PageShell title="Downloads" eyebrow="Support">
      <p>
        Account and transaction documents are issued through our broking
        partner, Firstock Broking Private Limited, and are available from
        your Firstock account. We&apos;re working on mirroring the most
        commonly requested forms here as well:
      </p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {CATEGORIES.map((c) => (
          <li
            key={c}
            className="rounded-xl border border-lavender-200 bg-lavender-50 px-4 py-3 text-sm text-ink"
          >
            {c}
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted">
        Coming soon — in the meantime, sign in to your Firstock account for
        statements and forms.
      </p>
    </PageShell>
  );
}
