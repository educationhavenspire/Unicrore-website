import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Unicrore — Portfolio Checkup",
  description:
    "A self-serve portfolio health check is on our roadmap — in the meantime, a financial planner consultation is included free with every Unicrore goal portfolio.",
};

export default function PortfolioCheckupPage() {
  return (
    <PageShell title="Portfolio Checkup" eyebrow="Utilities">
      <p>
        A self-serve portfolio health check — reviewing your allocation
        against your goal and target year — is on our roadmap and isn&apos;t
        live yet.
      </p>
      <p>
        In the meantime, a financial planner consultation is included with
        every Unicrore goal portfolio at no extra cost, and can cover the
        same ground.
      </p>
      <a
        href="/product#experts"
        className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/20 transition hover:brightness-110"
      >
        Book a consultation
      </a>
    </PageShell>
  );
}
