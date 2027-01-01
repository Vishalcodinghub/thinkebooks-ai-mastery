import type { Metadata } from 'next';
import { EbookCatalogSection } from '@/components/EbookCatalogSection';
import { FaqSection } from '@/components/FaqSection';
import { FinalCtaAndFooter } from '@/components/FinalCtaAndFooter';
import { JsonLd } from '@/components/JsonLd';
import { NewYearBundleBanner } from '@/components/NewYearBundleBanner';
import { NewYearBundleSection } from '@/components/NewYearBundleSection';
import { ReaderReviewsSection } from '@/components/ReaderReviewsSection';
import { SiteHeader } from '@/components/SiteHeader';
import { StoreBenefitsSection } from '@/components/StoreBenefitsSection';
import { StoreHero } from '@/components/StoreHero';
import { WhyChooseSection } from '@/components/WhyChooseSection';
import { STORE_FAQS } from '@/lib/ebooks';
import {
  absoluteUrl,
  buildFaqSchema,
  buildGraph,
  buildOrganizationSchema,
  buildWebSiteSchema,
  SITE_DEFAULT_OG_IMAGE,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: 'ThinkEbooks — AI eBooks, Automation & Prompt Guides',
  description:
    'Instant-download digital AI ebooks for students and professionals: AI automation guides, Claude AI guide, ChatGPT prompts, and 50 practical AI projects.',
  keywords: [
    'AI ebooks',
    'AI automation guides',
    'artificial intelligence learning',
    'ChatGPT prompts',
    'Claude AI guide',
    'AI tools for students',
    'business automation',
    'AI projects and workflows',
    'digital ebooks India',
  ],
  alternates: {
    canonical: absoluteUrl('/'),
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'ThinkEbooks — AI eBooks, Automation & Prompt Guides',
    description:
      'Instant-download digital AI ebooks for students and professionals: AI automation guides, Claude AI guide, ChatGPT prompts, and 50 practical AI projects.',
    type: 'website',
    locale: 'en_IN',
    url: absoluteUrl('/'),
    siteName: 'ThinkEbooks',
    images: [SITE_DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ThinkEbooks — AI eBooks, Automation & Prompt Guides',
    description:
      'Instant-download digital AI ebooks for students and professionals: AI automation guides, Claude AI guide, ChatGPT prompts, and 50 practical AI projects.',
    images: [SITE_DEFAULT_OG_IMAGE.url],
  },
};

export default function HomePage() {
  const jsonLd = buildGraph([
    buildOrganizationSchema(),
    buildWebSiteSchema(),
    buildFaqSchema(STORE_FAQS),
  ]);

  return (
    <div className="min-h-screen bg-[#09080f] text-[#f5f3ff]">
      <JsonLd data={jsonLd} />
      <NewYearBundleBanner />
      <SiteHeader />
      <main>
        <StoreHero />
        <NewYearBundleSection />
        <EbookCatalogSection />
        <StoreBenefitsSection />
        <WhyChooseSection />
        <ReaderReviewsSection />
        <FaqSection items={STORE_FAQS} />
      </main>
      <FinalCtaAndFooter />
    </div>
  );
}
