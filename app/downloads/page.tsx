import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Unicrore — Downloads",
  description:
    "Account opening, KYC, nomination and demat forms for your Firstock-held Unicrore account.",
};

// Every Unicrore investment sits in a Firstock demat account (see
// account-opening), so these are Firstock's own hosted forms — linked, not
// copied, since the files themselves live on Firstock's infrastructure.
const FORM_GROUPS: {
  heading: string;
  forms: { label: string; href: string }[];
}[] = [
  {
    heading: "Account opening",
    forms: [
      {
        label: "Application form — Individual",
        href: "https://firstock-common.s3.ap-south-1.amazonaws.com/new/Individual.pdf",
      },
      {
        label: "Application form — HUF",
        href: "https://firstock-common.s3.ap-south-1.amazonaws.com/new/zip/HUF.zip",
      },
      {
        label: "Application form — LLP",
        href: "https://firstock-common.s3.ap-south-1.amazonaws.com/new/zip/LLP.zip",
      },
      {
        label: "Application form — Partnership Firm",
        href: "https://firstock-common.s3.ap-south-1.amazonaws.com/new/zip/Partnership.zip",
      },
      {
        label: "Application form — Private Limited",
        href: "https://firstock-common.s3.ap-south-1.amazonaws.com/new/zip/Pvt+Ltd.zip",
      },
    ],
  },
  {
    heading: "Account maintenance",
    forms: [
      {
        label: "Account modification form",
        href: "https://firstock-common.s3.ap-south-1.amazonaws.com/new/Account+Modification+Form.pdf",
      },
      {
        label: "Account closure request form",
        href: "https://firstock-common.s3.ap-south-1.amazonaws.com/new/Account+Closure+Request+Form.pdf",
      },
      {
        label: "Segment activation form",
        href: "https://firstock-common.s3.ap-south-1.amazonaws.com/new/Segment+Activation+Form.pdf",
      },
      {
        label: "Bank modification form",
        href: "https://firstock-common.s3.ap-south-1.amazonaws.com/new/Bank+Modification+Form.pdf",
      },
      {
        label: "Dormant account activation form",
        href: "https://firstock-common.s3.ap-south-1.amazonaws.com/new/Dormant+Account+Activation+Form.pdf",
      },
    ],
  },
  {
    heading: "Nomination & demat",
    forms: [
      {
        label: "Nomination form",
        href: "https://firstock-common.s3.ap-south-1.amazonaws.com/new/Nomination+Form.pdf",
      },
      {
        label: "Pledge request form",
        href: "https://firstock-common.s3.ap-south-1.amazonaws.com/new/Pledge+Request+Form.pdf",
      },
      {
        label: "Unpledge request form",
        href: "https://firstock-common.s3.ap-south-1.amazonaws.com/new/UnPledge+Request+Form.pdf",
      },
      {
        label: "Dematerialization request form",
        href: "https://firstock-common.s3.ap-south-1.amazonaws.com/new/Dematerialization+Request+Form.pdf",
      },
      {
        label: "Rematerialization request form",
        href: "https://firstock-common.s3.ap-south-1.amazonaws.com/new/Rematerialization+Request+Form.pdf",
      },
      {
        label: "DIS annexure",
        href: "https://firstock-common.s3.ap-south-1.amazonaws.com/new/DIS+Annexure.pdf",
      },
    ],
  },
];

function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path
        d="M12 4v11m0 0 4-4m-4 4-4-4M5 19h14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function DownloadsPage() {
  return (
    <PageShell title="Downloads" eyebrow="Support">
      <p>
        Every Unicrore investment sits in a demat account held with our
        broking partner, Firstock Broking Private Limited — so account and
        transaction forms are issued and hosted by Firstock directly.
      </p>

      {FORM_GROUPS.map((group) => (
        <div key={group.heading}>
          <h3 className="text-sm font-semibold text-ink">{group.heading}</h3>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {group.forms.map((form) => (
              <li key={form.href}>
                <a
                  href={form.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-lavender-200 bg-lavender-50 px-4 py-3 text-sm text-ink transition hover:border-brand/40 hover:text-brand"
                >
                  <DownloadIcon />
                  {form.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <p className="text-xs text-muted">
        Contract notes and account statements are specific to your holdings
        and aren&apos;t static downloads — sign in to your Firstock account
        for those.
      </p>
    </PageShell>
  );
}
