import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductHero from "@/components/product/ProductHero";
import Pillars from "@/components/product/Pillars";
import Shift from "@/components/product/Shift";
import HowItWorks from "@/components/product/HowItWorks";
import PortfolioAllocation from "@/components/product/PortfolioAllocation";
import ByDesign from "@/components/product/ByDesign";
import ProductSuite from "@/components/product/ProductSuite";
import ExpertAccess from "@/components/product/ExpertAccess";
import AppPreview from "@/components/product/AppPreview";
import TrustCredentials from "@/components/product/TrustCredentials";
import ProductFAQ from "@/components/product/ProductFAQ";
import ClosingCTA from "@/components/product/ClosingCTA";
import { hero } from "@/content/product-page";

// Meta description drawn from the hero sub-headline, per the build spec's
// SEO requirement — not auto-generated from arbitrary page copy.
export const metadata: Metadata = {
  title: "Unicrore — Guided Investing",
  description: hero.body,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Unicrore",
  logo: "/icon-512.png",
};

export default function ProductPage() {
  return (
    <main className="flex-1">
      <Header />
      <ProductHero />
      <Pillars />
      <Shift />
      <HowItWorks />
      <PortfolioAllocation />
      <ByDesign />
      <ProductSuite />
      <ExpertAccess />
      <AppPreview />
      <TrustCredentials />
      <ProductFAQ />
      <ClosingCTA />
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
    </main>
  );
}
