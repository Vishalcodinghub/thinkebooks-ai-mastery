import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FinalCtaAndFooter } from '@/components/FinalCtaAndFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { ThankYouView } from '@/components/ThankYouView';
import { EBOOKS, getEbookBySlug, getOtherEbooks } from '@/lib/ebooks';

interface ThankYouSlugPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return EBOOKS.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({
  params,
}: ThankYouSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const ebook = getEbookBySlug(slug);

  if (!ebook) {
    return {
      title: 'Download Not Found | ThinkEbooks',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: `Payment Successful — Download ${ebook.title} | ThinkEbooks`,
    description: `Thank you for purchasing ${ebook.title}. Download your PDF copy instantly.`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function ThankYouSlugPage({ params }: ThankYouSlugPageProps) {
  const { slug } = await params;
  const ebook = getEbookBySlug(slug);

  if (!ebook) {
    notFound();
  }

  const otherBooks = getOtherEbooks(slug);

  return (
    <div className="flex min-h-screen flex-col bg-[#09080f] text-[#f5f3ff]">
      <div className="w-full border-b border-white/[0.08] bg-[#141122] px-4 py-2 text-center text-[12.5px] font-medium text-[#d8d3e8]">
        Payment received <span className="mx-1.5 text-[#b9a5ff]" aria-hidden="true">·</span> Your digital eBook is ready to download
      </div>
      <SiteHeader />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-[1040px] px-5 py-24 text-center text-[15px] text-[#9c96b0]">
              Preparing your download for {ebook.title}...
            </div>
          }
        >
          <ThankYouView ebook={ebook} otherBooks={otherBooks} />
        </Suspense>
      </main>
      <FinalCtaAndFooter />
    </div>
  );
}
