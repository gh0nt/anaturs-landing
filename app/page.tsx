import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/home/HeroSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import FeaturedExperiencesSection from "@/components/home/FeaturedExperiencesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">
      <Header />

      <main>
        <HeroSection />
        <WhyChooseUsSection />
        <FeaturedExperiencesSection />
        <TestimonialsSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
