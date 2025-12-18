import {
  HeroSection,
  TrustedByLogos,
  HomeServicesSection,
  WhyChooseUsSection,
  JourneySection,
  EcommerceSection,
  BudgetSection,
  TestimonialsSection,
} from "@/components/home";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <HeroSection />
      <TrustedByLogos />
      <HomeServicesSection />
      <WhyChooseUsSection />
      <JourneySection />
      <EcommerceSection />
      <BudgetSection />
      <TestimonialsSection />
      <Footer />
    </main>
  );
}

