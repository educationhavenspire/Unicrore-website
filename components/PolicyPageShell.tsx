import PageShell from "./PageShell";
import type { PolicyPage } from "@/content/policy-pages";

/**
 * Shell for the 14 on-site legal/regulatory pages, rendering Unicrore's
 * compliance-drafted content from content/policy-pages.ts.
 */
export default function PolicyPageShell({ policy }: { policy: PolicyPage }) {
  return (
    <PageShell title={policy.title} eyebrow="Legal & Regulatory">
      <p className="text-xs text-muted">
        Effective Date: {policy.effectiveDate}
      </p>

      {policy.sections.map((section, i) => (
        <div key={i}>
          {section.heading && (
            <h2 className="font-serif text-lg font-semibold text-ink sm:text-xl">
              {section.heading}
            </h2>
          )}
          {section.paragraphs &&
            (section.callout ? (
              <div className="rounded-2xl border border-brand/20 bg-lavender-50 p-5">
                {section.paragraphs.map((p, j) => (
                  <p
                    key={j}
                    className="text-sm font-medium leading-relaxed text-ink"
                  >
                    {p}
                  </p>
                ))}
              </div>
            ) : (
              section.paragraphs.map((p, j) => (
                <p key={j} className={section.heading ? "mt-2" : ""}>
                  {p}
                </p>
              ))
            ))}
          {section.list &&
            (section.ordered ? (
              <ol className="mt-2 list-decimal space-y-1.5 pl-5">
                {section.list.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ol>
            ) : (
              <ul className="mt-2 list-disc space-y-1.5 pl-5">
                {section.list.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            ))}
        </div>
      ))}

      <p className="text-xs text-muted">
        Unicrore · support@unicrore.com · Kakkanad, Kochi, Kerala 682030
      </p>
    </PageShell>
  );
}
