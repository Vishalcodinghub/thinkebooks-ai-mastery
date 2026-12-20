import { BenefitsSection } from '@/components/BenefitsSection';
import { FaqSection } from '@/components/FaqSection';
import { FinalCtaAndFooter } from '@/components/FinalCtaAndFooter';
import { HeroSection } from '@/components/HeroSection';
import { PurchaseSection } from '@/components/PurchaseSection';
import { SiteHeader } from '@/components/SiteHeader';
import { TopicsSection } from '@/components/TopicsSection';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f6f8fc] text-[#0b1640]">
      <SiteHeader />
      <main>
        <HeroSection />
        <TopicsSection />
        <BenefitsSection />
        <PurchaseSection />
        <FaqSection />
      </main>
      <FinalCtaAndFooter />
    </div>
  );
}
