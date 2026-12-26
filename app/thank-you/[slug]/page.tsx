import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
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
    return { title: 'Download Not Found | ThinkEbooks' };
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
  const year = new Date().getFullYear();

  return (
    <div className="flex min-h-screen flex-col bg-[#f6f8fc] text-[#0b1640]">
      <div className="w-full bg-[#0b1640] px-4 py-2 text-center text-[12.5px] font-medium tracking-[0.01em] text-[#e8eefb]">
        Payment received <span className="mx-1.5 text-[#fb923c]" aria-hidden="true">·</span> Your digital eBook is ready to download
      </div>

      <header className="border-b border-[#0b1640]/[0.08] bg-[#f6f8fc]/90 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1180px] items-center justify-between gap-8 px-5 sm:px-8">
          <Link
            href="/"
            aria-label="ThinkEbooks home"
            className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d47c8]"
          >
            <BrandMark />
          </Link>

          <Link
            href="/ebooks"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#46506b] transition-colors hover:text-[#0b1640] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to library</span>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-[1040px] px-5 py-24 text-center text-[15px] text-[#46506b]">
              Preparing your download for {ebook.title}...
            </div>
          }
        >
          <ThankYouView ebook={ebook} otherBooks={otherBooks} />
        </Suspense>
      </main>

      <footer className="border-t border-[#0b1640]/[0.08] bg-[#f6f8fc]">
        <div className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-4 px-5 py-8 text-[13.5px] text-[#46506b] sm:flex-row sm:items-center sm:px-8">
          <Link href="/" aria-label="ThinkEbooks home">
            <BrandMark />
          </Link>
          <p className="text-[#46506b]">Useful ideas for a changing world.</p>
          <span className="tabular-nums text-[#646f8a]">
            © {year} ThinkEbooks. All rights reserved.
          </span>
        </div>
      </footer>
    </div>
  );
}
