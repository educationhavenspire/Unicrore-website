import PageShell from "./PageShell";

/**
 * Shell for the 13 on-site legal/regulatory pages. These are binding
 * compliance documents — the actual text has to come from Unicrore's legal
 * team, not be invented here, so every one of these renders a clear pending
 * notice instead of placeholder legal language.
 */
export default function PolicyPageShell({ title }: { title: string }) {
  return (
    <PageShell title={title} eyebrow="Legal & Regulatory">
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <p className="text-sm font-semibold text-amber-900">
          Content pending legal review
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-amber-900/80">
          This page is a placeholder. The {title.toLowerCase()} text will be
          published here once it has been drafted and approved by Unicrore&apos;s
          compliance team — nothing on this page should be treated as final
          until then.
        </p>
      </div>
      <p className="text-xs text-muted">Last updated: —</p>
    </PageShell>
  );
}
