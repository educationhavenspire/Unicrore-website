import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Unicrore — About Us",
  description:
    "A technology platform for financial distributors, independent financial advisors and their clients — guided, team-curated portfolios for investors, and tools, research and support for distributors.",
};

export default function AboutUsPage() {
  return (
    <PageShell title="About Us" eyebrow="Company">
      <p>
        Unicrore is a technology platform built for financial distributors,
        independent financial advisors and their clients. We started with a
        simple observation: distributors spend more time wrestling with tools
        than growing their practice, and their clients spend more time
        comparing products than actually investing.
      </p>
      <p>
        For distributors, that means advanced tools, product research,
        learning content, marketing support and a dedicated relationship
        manager — the back-office work of running a distribution business,
        handled so you can focus on your clients.
      </p>
      <p>
        For investors, it means a guided, team-curated portfolio model: a
        goal, a target year, and a single recommendation — built by our
        research team, not assembled from a menu.
      </p>
      <p>
        Investments are executed through our broking partner, Firstock
        Broking Private Limited (NSE Authorised Person — AP292600013, SEBI
        registration — INZ000260334), and held in a demat account in each
        investor&apos;s own name. Unicrore never takes custody of client funds or
        holdings.
      </p>
      <p>
        Unicrore is registered at 9/483, Opposite Infopark, Smart City Short
        Road, Edachira, Kakkanad, Kochi, Kerala 682030.
      </p>
    </PageShell>
  );
}
