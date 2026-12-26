import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EbookDetailView } from '@/components/EbookDetailView';
import { SiteHeader } from '@/components/SiteHeader';
import { EBOOKS, getEbookBySlug, getOtherEbooks } from '@/lib/ebooks';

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
    return { title: 'eBook Not Found — ThinkEbooks' };
  }

  return {
    title: `${ebook.title} — ₹${ebook.priceInr} | ThinkEbooks`,
    description: `${ebook.subtitle} Get the ${ebook.pdfPageCount}-page PDF for ₹${ebook.priceInr}.`,
    openGraph: {
      title: `${ebook.title} — ThinkEbooks`,
      description: ebook.subtitle,
      type: 'website',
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

  return (
    <div className="min-h-screen bg-[#f6f8fc] text-[#0b1640]">
      <SiteHeader />
      <EbookDetailView ebook={ebook} otherBooks={otherBooks} />
    </div>
  );
}
