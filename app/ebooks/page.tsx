import type { Metadata } from 'next';
import { EbookCatalogSection } from '@/components/EbookCatalogSection';
import { FaqSection } from '@/components/FaqSection';
import { FinalCtaAndFooter } from '@/components/FinalCtaAndFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { STORE_FAQS } from '@/lib/ebooks';

export const metadata: Metadata = {
  title: 'All eBooks — ThinkEbooks Library',
  description:
    'Browse all 3 practical digital guides from ThinkEbooks: AI & Automation Mastery 2027 (₹79), Mastering Claude (₹99), and The Student’s AI Prompt Bible Part 1 (₹99).',
};

export default function EbooksIndexPage() {
  return (
    <div className="min-h-screen bg-[#f6f8fc] text-[#0b1640]">
      <SiteHeader />
      <main>
        <EbookCatalogSection compactHeading />
        <div className="border-t border-[#0b1640]/[0.06] bg-white">
          <FaqSection items={STORE_FAQS} />
        </div>
      </main>
      <FinalCtaAndFooter />
    </div>
  );
}
