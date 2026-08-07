import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Unicrore — Resources",
  description:
    "Guides and tools for Unicrore investors — the investment calculator, guided investing FAQ, and product walkthroughs.",
};

const RESOURCES = [
  {
    title: "Investment calculator",
    body: "Estimate returns across SIP, Step-up SIP, Lumpsum and SWP.",
    href: "/#solutions",
    external: false,
  },
  {
    title: "Guided investing FAQ",
    body: "Answers on how portfolios are built, where your money is held, and how to withdraw.",
    href: "/product#faq",
    external: false,
  },
  {
    title: "YouTube",
    body: "Product walkthroughs and market updates.",
    href: "https://www.youtube.com/@unicrore",
    external: true,
  },
];

export default function ResourcesPage() {
  return (
    <PageShell title="Resources" eyebrow="Utilities">
      <p>
        A learning hub with structured courses and guides is on our roadmap.
        For now, here&apos;s where to start:
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {RESOURCES.map((r) =>
          r.external ? (
            <a
              key={r.title}
              href={r.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-lavender-200 bg-lavender-50 p-5 transition hover:border-brand/40"
            >
              <h3 className="text-sm font-semibold text-ink">{r.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{r.body}</p>
            </a>
          ) : (
            <Link
              key={r.title}
              href={r.href}
              className="rounded-2xl border border-lavender-200 bg-lavender-50 p-5 transition hover:border-brand/40"
            >
              <h3 className="text-sm font-semibold text-ink">{r.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{r.body}</p>
            </Link>
          ),
        )}
      </div>
    </PageShell>
  );
}
