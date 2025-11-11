import { HeroSection } from "@/components/HeroSection";
import { LearningOutcomes } from "@/components/LearningOutcomes";
import { PaymentSection } from "@/components/PaymentSection";
import { BonusSection } from "@/components/BonusSection";
import { IncludedSection } from "@/components/IncludedSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CTASection } from "@/components/CTASection";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <LearningOutcomes />
      <PaymentSection />
      <BonusSection />
      <IncludedSection />
      <TestimonialsSection />
      <CTASection />
      <WhatsAppButton />
    </main>
  );
};

export default Index;
