import { EbookCatalogSection } from '@/components/EbookCatalogSection';
import { FaqSection } from '@/components/FaqSection';
import { FinalCtaAndFooter } from '@/components/FinalCtaAndFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { StoreBenefitsSection } from '@/components/StoreBenefitsSection';
import { StoreHero } from '@/components/StoreHero';
import { STORE_FAQS } from '@/lib/ebooks';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f6f8fc] text-[#0b1640]">
      <SiteHeader />
      <main>
        <StoreHero />
        <EbookCatalogSection />
        <StoreBenefitsSection />
        <FaqSection items={STORE_FAQS} />
      </main>
      <FinalCtaAndFooter />
    </div>
  );
}
