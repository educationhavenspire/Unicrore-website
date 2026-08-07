import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Unicrore — Account Opening",
  description:
    "Open a demat account with our broking partner, Firstock Broking Private Limited, to start investing with a Unicrore goal-based portfolio.",
};

export default function AccountOpeningPage() {
  return (
    <PageShell title="Account Opening" eyebrow="Support">
      <p>
        Every Unicrore investment is held in a demat account opened in your
        own name with our broking partner, Firstock Broking Private Limited
        (NSE Authorised Person — AP292600013). Unicrore never takes custody
        of your funds or holdings, so account opening happens directly on
        Firstock&apos;s platform.
      </p>
      <p>
        Once your account is open, come back and start with a goal — we&apos;ll
        build the portfolio and walk you through it before you invest a
        rupee.
      </p>
      <a
        href="https://signup.firstock.in/?p=usllp"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/20 transition hover:brightness-110"
      >
        Open a demat account
      </a>
    </PageShell>
  );
}
