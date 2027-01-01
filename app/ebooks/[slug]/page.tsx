import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EbookDetailView } from '@/components/EbookDetailView';
import { FinalCtaAndFooter } from '@/components/FinalCtaAndFooter';
import { JsonLd } from '@/components/JsonLd';
import { NewYearBundleBanner } from '@/components/NewYearBundleBanner';
import { SiteHeader } from '@/components/SiteHeader';
import { EBOOKS, getEbookBySlug, getOtherEbooks } from '@/lib/ebooks';
import { absoluteUrl, buildEbookSchemas, buildGraph, getEbookSeo } from '@/lib/seo';

interface EbookPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return EBOOKS.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({ params }: EbookPageProps): Promise<Metadata> {
  const { slug } = await params;
  const ebook = getEbookBySlug(slug);

  if (!ebook) {
    return {
      title: 'eBook Not Found — ThinkEbooks',
      robots: { index: false, follow: false },
    };
  }

  const seo = getEbookSeo(ebook);
  const pageUrl = absoluteUrl(`/ebooks/${ebook.slug}`);
  const coverUrl = absoluteUrl(ebook.coverSrc);

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: `/ebooks/${ebook.slug}`,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      type: 'book',
      locale: 'en_IN',
      url: pageUrl,
      siteName: 'ThinkEbooks',
      images: [
        {
          url: coverUrl,
          width: ebook.coverWidth,
          height: ebook.coverHeight,
          alt: ebook.coverAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [coverUrl],
    },
  };
}

export default async function EbookProductPage({ params }: EbookPageProps) {
  const { slug } = await params;
  const ebook = getEbookBySlug(slug);

  if (!ebook) {
    notFound();
  }

  const otherBooks = getOtherEbooks(slug);
  const jsonLd = buildGraph(buildEbookSchemas(ebook));

  return (
    <div className="min-h-screen bg-[#09080f] text-[#f5f3ff]">
      <JsonLd data={jsonLd} />
      <NewYearBundleBanner />
      <SiteHeader />
      <EbookDetailView ebook={ebook} otherBooks={otherBooks} />
      <FinalCtaAndFooter />
    </div>
  );
}
