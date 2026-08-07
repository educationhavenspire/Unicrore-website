import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Unicrore — Notice Board",
  description:
    "Regulatory notices, circulars and platform announcements from Unicrore.",
};

export default function NoticeBoardPage() {
  return (
    <PageShell title="Notice Board" eyebrow="Utilities">
      <div className="rounded-2xl border border-lavender-200 bg-lavender-50 p-6 text-center">
        <p className="text-sm font-medium text-ink">
          No notices at this time.
        </p>
        <p className="mt-1.5 text-sm text-muted">
          Regulatory notices, circulars and platform announcements will be
          posted here as they&apos;re issued.
        </p>
      </div>
    </PageShell>
  );
}
