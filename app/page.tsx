import Hero from "@/components/Hero";
import Community from "@/components/Community";
import Calculator from "@/components/Calculator";
import TrustedBy from "@/components/TrustedBy";
import Products from "@/components/Products";
import SmartTech from "@/components/SmartTech";
import Partners from "@/components/Partners";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Community />
      <Calculator />
      <TrustedBy />
      <Products />
      <SmartTech />
      <Partners />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
