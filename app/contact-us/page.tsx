import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Unicrore — Contact Us",
  description:
    "Get in touch with Unicrore, or reach our broking partner Firstock directly for account, trading and fund-transfer support.",
};

export default function ContactUsPage() {
  return (
    <PageShell title="Contact Us" eyebrow="Company">
      <p>
        The fastest way to reach us right now is through the form below, or
        via our social channels — a dedicated support email and phone line
        will be published here shortly.
      </p>

      <div className="rounded-2xl border border-lavender-200 bg-lavender-50 p-5">
        <h3 className="text-sm font-semibold text-ink">Registered office</h3>
        <p className="mt-1.5 text-sm text-muted">
          9/483, Opposite Infopark, Smart City Short Road, Edachira,
          Kakkanad, Kochi, Kerala 682030
        </p>
      </div>

      <div className="rounded-2xl border border-lavender-200 bg-lavender-50 p-5">
        <h3 className="text-sm font-semibold text-ink">
          Account, trading or fund-transfer queries
        </h3>
        <p className="mt-1.5 text-sm text-muted">
          Investments are held and executed through our broking partner,
          Firstock Broking Private Limited. For anything specific to your
          account, their support team can help directly.
        </p>
        <a
          href="https://app.firstock.in/login"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition hover:text-brand-700"
        >
          Go to your Firstock account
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
      </div>

      <a
        href="https://tally.so/r/Ekgell"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/20 transition hover:brightness-110"
      >
        Send us a message
      </a>
    </PageShell>
  );
}
