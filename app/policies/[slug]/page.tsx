import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PolicyPageShell from "@/components/PolicyPageShell";
import { POLICY_PAGES } from "@/content/policy-pages";

export function generateStaticParams() {
  return Object.keys(POLICY_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const title = POLICY_PAGES[slug];
  return {
    title: title ? `Unicrore — ${title}` : "Unicrore",
    description: title
      ? `${title} — Unicrore's regulatory and legal disclosures for investors.`
      : undefined,
  };
}

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = POLICY_PAGES[slug];
  if (!title) notFound();

  return <PolicyPageShell title={title} />;
}
