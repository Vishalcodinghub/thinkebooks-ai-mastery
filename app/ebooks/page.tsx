import type { Metadata } from 'next';
import { EbookCatalogSection } from '@/components/EbookCatalogSection';
import { FaqSection } from '@/components/FaqSection';
import { FinalCtaAndFooter } from '@/components/FinalCtaAndFooter';
import { JsonLd } from '@/components/JsonLd';
import { NewYearBundleBanner } from '@/components/NewYearBundleBanner';
import { NewYearBundleSection } from '@/components/NewYearBundleSection';
import { SiteHeader } from '@/components/SiteHeader';
import { EBOOKS, STORE_FAQS } from '@/lib/ebooks';
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
  buildGraph,
  buildOrganizationSchema,
  SITE_DEFAULT_OG_IMAGE,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: 'All Digital eBooks & Guides | ThinkEbooks',
  description:
    'Browse all 6 ThinkEbooks digital PDF guides: AI automation (₹79), Claude AI (₹99), Student AI Prompt Bible (₹99), 50 AI Projects (₹99), Social Media Monetization (₹99), and The 30-Day Money Reset (₹99).',
  keywords: [
    'AI ebooks',
    'AI automation guides',
    'Claude AI guide',
    'AI tools for students',
    'social media monetization guide',
    'personal finance ebook India',
    'digital ebooks India',
  ],
  alternates: {
    canonical: '/ebooks',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'All Digital eBooks & Guides | ThinkEbooks',
    description:
      'Browse all 6 ThinkEbooks digital PDF guides: AI automation (₹79), Claude AI (₹99), Student AI Prompt Bible (₹99), 50 AI Projects (₹99), Social Media Monetization (₹99), and The 30-Day Money Reset (₹99).',
    type: 'website',
    locale: 'en_IN',
    url: absoluteUrl('/ebooks'),
    siteName: 'ThinkEbooks',
    images: [SITE_DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'All Digital eBooks & Guides | ThinkEbooks',
    description:
      'Browse all 6 ThinkEbooks digital PDF guides: AI automation (₹79), Claude AI (₹99), Student AI Prompt Bible (₹99), 50 AI Projects (₹99), Social Media Monetization (₹99), and The 30-Day Money Reset (₹99).',
    images: [SITE_DEFAULT_OG_IMAGE.url],
  },
};

export default function EbooksIndexPage() {
  const jsonLd = buildGraph([
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'eBooks', path: '/ebooks' },
    ]),
    buildCollectionPageSchema(EBOOKS),
    buildFaqSchema(STORE_FAQS),
  ]);

  return (
    <div className="min-h-screen bg-[#09080f] text-[#f5f3ff]">
      <JsonLd data={jsonLd} />
      <NewYearBundleBanner />
      <SiteHeader />
      <main>
        <EbookCatalogSection asCatalogPage />
        <NewYearBundleSection />
        <FaqSection items={STORE_FAQS} />
      </main>
      <FinalCtaAndFooter />
    </div>
  );
}
