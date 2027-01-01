import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { FinalCtaAndFooter } from '@/components/FinalCtaAndFooter';
import { JsonLd } from '@/components/JsonLd';
import { SampleActionButtons } from '@/components/SampleActionButtons';
import { SiteHeader } from '@/components/SiteHeader';
import { EBOOKS, getEbookBySlug } from '@/lib/ebooks';
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildGraph,
  buildOrganizationSchema,
  getEbookSeo,
} from '@/lib/seo';

interface SamplePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return EBOOKS.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({ params }: SamplePageProps): Promise<Metadata> {
  const { slug } = await params;
  const ebook = getEbookBySlug(slug);
  if (!ebook) {
    return {
      title: 'Sample Not Found | ThinkEbooks',
      robots: { index: false, follow: false },
    };
  }
  const seo = getEbookSeo(ebook);
  const pageUrl = absoluteUrl(`/ebooks/${ebook.slug}/sample`);
  const coverUrl = absoluteUrl(ebook.coverSrc);

  return {
    title: seo.sampleTitle,
    description: seo.sampleDescription,
    alternates: {
      canonical: `/ebooks/${ebook.slug}/sample`,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: seo.sampleTitle,
      description: seo.sampleDescription,
      type: 'article',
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
      title: seo.sampleTitle,
      description: seo.sampleDescription,
      images: [coverUrl],
    },
  };
}

export default async function EbookSamplePage({ params }: SamplePageProps) {
  const { slug } = await params;
  const ebook = getEbookBySlug(slug);

  if (!ebook) {
    notFound();
  }

  const jsonLd = buildGraph([
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'eBooks', path: '/ebooks' },
      { name: ebook.shortTitle, path: `/ebooks/${ebook.slug}` },
      { name: 'Sample Preview', path: `/ebooks/${ebook.slug}/sample` },
    ]),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-[#09080f] text-[#f5f3ff]">
      <JsonLd data={jsonLd} />
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-5 py-10 sm:px-8 sm:py-14">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/ebooks/${ebook.slug}`}
            className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#b9a5ff] transition-colors hover:text-[#d4c7ff]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to ebook</span>
          </Link>

          <nav aria-label="Breadcrumb" className="text-[12.5px] text-[#8b859e]">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="transition-colors hover:text-[#b9a5ff]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/ebooks" className="transition-colors hover:text-[#b9a5ff]">
                  eBooks
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href={`/ebooks/${ebook.slug}`}
                  className="transition-colors hover:text-[#b9a5ff]"
                >
                  {ebook.shortTitle}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#cfc9e2]">
                Sample
              </li>
            </ol>
          </nav>
        </div>

        <div className="mt-7 grid items-start gap-7 lg:grid-cols-[1.65fr_0.75fr]">
          {/* Reader card matching Screenshot 5 */}
          <article className="rounded-2xl border border-white/[0.08] bg-[#12101c] p-7 sm:p-11">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
              {ebook.sample.kicker}
            </p>

            <h1 className="mt-3 font-serif-accent text-[clamp(2.25rem,4.2vw,3.3rem)] leading-[1.08] font-medium italic text-white">
              {ebook.sample.title}
            </h1>

            <p className="mt-4 text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
              {ebook.sample.chapterLabel}
            </p>

            <div className="mt-7 space-y-5 border-t border-white/[0.08] pt-7 text-[16.5px] leading-[1.78] text-[#dcd7ec]">
              {ebook.sample.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-9 border-t border-white/[0.08] pt-5 text-[12.5px] text-[#8b859e]">
              {ebook.sample.endLabel}
            </div>
          </article>

          {/* Sticky buy card matching Screenshot 5 */}
          <aside className="rounded-2xl border border-white/[0.08] bg-[#12101c] p-6 lg:sticky lg:top-[92px]">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
              {ebook.edition} · ThinkEbooks
            </p>
            <h2 className="mt-2 font-display text-[1.45rem] leading-[1.2] font-bold tracking-[-0.02em] text-white">
              Want the full book?
            </h2>
            <p className="mt-2.5 text-[14px] leading-[1.6] text-[#9c96b0]">
              Read all <span className="tabular-nums">{ebook.pdfPageCount}</span> pages and save your own copy as a permanent offline PDF ({ebook.pdfFileSize}).
            </p>

            <SampleActionButtons ebook={ebook} />
          </aside>
        </div>
      </main>

      <FinalCtaAndFooter />
    </div>
  );
}
