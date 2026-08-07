import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Unicrore — Company Profile",
  description:
    "Unicrore's registered office, broking and depository details — investment execution and custody handled through our registered broking partner, Firstock Broking Private Limited.",
};

const PROFILE: { label: string; value: string }[] = [
  { label: "Entity", value: "Unicrore" },
  {
    label: "Registered office",
    value:
      "9/483, Opposite Infopark, Smart City Short Road, Edachira, Kakkanad, Kochi, Kerala 682030",
  },
  {
    label: "Broking",
    value:
      "NSE Authorised Person — AP292600013. SEBI registration — INZ000260334. Associated broker: Firstock Broking Private Limited.",
  },
  {
    label: "Demat services",
    value:
      "Firstock Broking Pvt Ltd, No 350, 1st Floor, 36th A Cross 7th Main Rd, 5th Block Jayanagar, Bengaluru, KA 560041.",
  },
  {
    label: "Depository",
    value: "CDSL — SEBI Registration No. IN-DP-67-2015.",
  },
];

export default function CompanyProfilePage() {
  return (
    <PageShell title="Company Profile" eyebrow="Company">
      <p>
        Unicrore operates a technology platform for financial distributors
        and their clients, with investment execution and custody handled
        through our registered broking partner.
      </p>
      <dl className="divide-y divide-lavender-200 rounded-2xl border border-lavender-200">
        {PROFILE.map((row) => (
          <div
            key={row.label}
            className="grid gap-1 p-4 sm:grid-cols-[160px_1fr] sm:gap-6 sm:p-5"
          >
            <dt className="text-xs font-bold uppercase tracking-wide text-brand">
              {row.label}
            </dt>
            <dd className="text-sm leading-relaxed text-ink">{row.value}</dd>
          </div>
        ))}
      </dl>
    </PageShell>
  );
}
