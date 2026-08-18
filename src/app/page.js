import Navbar from "@/components/navigation/Navbar";
import Hero from "@/components/marketing/Hero";
import Features from "@/components/marketing/Features";
import Industries from "@/components/marketing/Industries";
import BuiltForBusiness from "@/components/marketing/BuiltForBusiness";
import ProductInAction from "@/components/marketing/ProductInAction";
import OneBusinessOneSystem from "@/components/marketing/OneBusinessOneSystem";
import PricingPreview from "@/components/marketing/PricingPreview";
import FAQ from "@/components/marketing/FAQ";
import FinalCTA from "@/components/marketing/FinalCTA";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white flex flex-col selection:bg-[#3EBA7C]/20 selection:text-[#212761]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <Industries />
        <BuiltForBusiness />
        <ProductInAction />
        <OneBusinessOneSystem />
        <PricingPreview />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
