import Hero from "@/components/Hero";
import Community from "@/components/Community";
import Calculator from "@/components/Calculator";
import Products from "@/components/Products";
import SmartTech from "@/components/SmartTech";
import Partners from "@/components/Partners";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Community />
      <Calculator />
      <Products />
      <SmartTech />
      <Partners />
      <Testimonials />
      <Footer />
    </main>
  );
}
