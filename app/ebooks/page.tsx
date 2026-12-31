import type { Metadata } from 'next';
import { EbookCatalogSection } from '@/components/EbookCatalogSection';
import { FaqSection } from '@/components/FaqSection';
import { FinalCtaAndFooter } from '@/components/FinalCtaAndFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { STORE_FAQS } from '@/lib/ebooks';

export const metadata: Metadata = {
  title: 'All eBooks — ThinkEbooks Library',
  description:
    'Browse all 4 practical digital guides from ThinkEbooks: AI & Automation Mastery 2027 (₹79), Mastering Claude (₹99), The Student’s AI Prompt Bible Part 1 (₹99), and Fifty AI Projects That Get You Noticed (₹129).',
};

export default function EbooksIndexPage() {
  return (
    <div className="min-h-screen bg-[#09080f] text-[#f5f3ff]">
      <SiteHeader />
      <main>
        <EbookCatalogSection />
        <FaqSection items={STORE_FAQS} />
      </main>
      <FinalCtaAndFooter />
    </div>
  );
}
