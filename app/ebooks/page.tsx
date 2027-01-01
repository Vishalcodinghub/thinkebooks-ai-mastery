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
  title: 'All AI eBooks & Automation Guides | ThinkEbooks',
  description:
    'Browse all 4 ThinkEbooks digital PDF guides: AI automation (₹79), Claude AI guide (₹99), Student AI Prompt Bible (₹99), and 50 AI Projects (₹129).',
  keywords: [
    'AI ebooks',
    'AI automation guides',
    'Claude AI guide',
    'AI tools for students',
    'ChatGPT prompts',
    'AI projects and workflows',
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
    title: 'All AI eBooks & Automation Guides | ThinkEbooks',
    description:
      'Browse all 4 ThinkEbooks digital PDF guides: AI automation (₹79), Claude AI guide (₹99), Student AI Prompt Bible (₹99), and 50 AI Projects (₹129).',
    type: 'website',
    locale: 'en_IN',
    url: absoluteUrl('/ebooks'),
    siteName: 'ThinkEbooks',
    images: [SITE_DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'All AI eBooks & Automation Guides | ThinkEbooks',
    description:
      'Browse all 4 ThinkEbooks digital PDF guides: AI automation (₹79), Claude AI guide (₹99), Student AI Prompt Bible (₹99), and 50 AI Projects (₹129).',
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
