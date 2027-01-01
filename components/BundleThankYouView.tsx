'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Download,
  ExternalLink,
} from 'lucide-react';
import { motion } from 'motion/react';
import { BUNDLE_BOOKS, EBOOKS, getEbookBySlug, type EbookProduct } from '@/lib/ebooks';
import { EbookCover } from './EbookCover';

export function BundleThankYouView() {
  const searchParams = useSearchParams();
  const [downloadedSlugs, setDownloadedSlugs] = useState<string[]>([]);

  const itemsParam = searchParams.get('items') ?? '';
  const paymentId =
    searchParams.get('razorpay_payment_id') ||
    searchParams.get('payment_id') ||
    searchParams.get('ref') ||
    '';

  const purchasedBooks: EbookProduct[] = [];
  for (const raw of itemsParam.split(',')) {
    const slug = raw.trim();
    if (!slug) continue;
    const book = getEbookBySlug(slug);
    if (book && !purchasedBooks.some((b) => b.slug === book.slug)) {
      purchasedBooks.push(book);
    }
  }

  const booksToShow = purchasedBooks.length > 0 ? purchasedBooks : BUNDLE_BOOKS;
  const remainingBooks = EBOOKS.filter(
    (book) => !booksToShow.some((purchased) => purchased.slug === book.slug)
  );

  const markDownloaded = (slug: string) => {
    setDownloadedSlugs((prev) => (prev.includes(slug) ? prev : [...prev, slug]));
  };

  const handleDownloadAll = () => {
    booksToShow.forEach((book, index) => {
      window.setTimeout(() => {
        const link = document.createElement('a');
        link.href = book.pdfUrl;
        link.download = book.pdfFileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        markDownloaded(book.slug);
      }, index * 300);
    });
  };

  return (
    <div className="relative overflow-hidden bg-[#09080f] text-[#f5f3ff]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_55%_at_50%_10%,rgba(128,96,225,0.22)_0%,rgba(9,8,15,0)_74%)]"
      />

      <section className="relative z-10 mx-auto max-w-[1040px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-[660px] text-center"
        >
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#b9a5ff]/35 bg-[#b9a5ff]/15 text-[#b9a5ff]">
            <CheckCircle2 className="h-8 w-8" strokeWidth={2} aria-hidden="true" />
          </div>

          <p className="mb-3 text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
            Order confirmed · ThinkEbooks
          </p>

          <h1 className="font-display text-[clamp(2.3rem,4.6vw,3.5rem)] leading-[1.06] font-extrabold tracking-[-0.035em] text-white">
            Payment{' '}
            <span className="font-serif-accent font-medium italic text-[#b9a5ff]">
              successful.
            </span>
          </h1>

          <p className="mt-4 text-[16px] leading-[1.68] text-[#a5a0b8] sm:text-[17px]">
            Thank you for your order from <strong className="text-white">ThinkEbooks</strong>. Download every PDF included in your bundle below.
          </p>

          {paymentId && (
            <p className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#12101c] px-4 py-2 text-[13px] font-medium text-[#b5afc7]">
              <span>Payment reference:</span>
              <span className="font-mono font-semibold text-white tabular-nums">
                {paymentId}
              </span>
            </p>
          )}

          <div className="mt-7">
            <button
              type="button"
              onClick={handleDownloadAll}
              className="inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#b9a5ff] px-7 py-3 text-[15px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cbbaff]"
            >
              <Download className="h-4.5 w-4.5" strokeWidth={2.2} aria-hidden="true" />
              <span>Download all {booksToShow.length} PDFs</span>
            </button>
          </div>
        </motion.div>

        <div className="mt-12 space-y-4">
          {booksToShow.map((book) => {
            const isDownloaded = downloadedSlugs.includes(book.slug);
            return (
              <div
                key={book.slug}
                className="flex flex-col gap-5 rounded-2xl border border-white/[0.08] bg-[#12101c] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >
                <div className="flex items-center gap-5">
                  <EbookCover ebook={book} size="thumb" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-[0.12em] text-[#b9a5ff] uppercase tabular-nums">
                      {book.edition} · {book.pdfPageCount} pages · {book.pdfFileSize}
                    </p>
                    <h2 className="mt-1 font-display text-[1.2rem] leading-snug font-bold text-white">
                      {book.title}
                    </h2>
                    <p className="mt-1 text-[13px] text-[#8b859e]">{book.pdfFileName}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
                  <a
                    href={book.pdfUrl}
                    download={book.pdfFileName}
                    onClick={() => markDownloaded(book.slug)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#b9a5ff] px-5 py-2.5 text-[14px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cbbaff]"
                  >
                    {isDownloaded ? (
                      <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                    ) : (
                      <Download className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{isDownloaded ? 'Downloaded' : 'Download PDF'}</span>
                  </a>

                  <a
                    href={book.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/[0.14] bg-[#0b0913] px-4 py-2.5 text-[14px] font-semibold text-white transition-colors hover:border-[#b9a5ff]/45"
                  >
                    <BookOpen className="h-4 w-4 text-[#b9a5ff]" aria-hidden="true" />
                    <span>Read</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {remainingBooks.length > 0 && (
          <div className="mt-12">
            <p className="mb-4 text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
              Complete your ThinkEbooks library
            </p>
            <div className="grid gap-5 sm:grid-cols-2">
              {remainingBooks.map((other) => (
                <Link
                  key={other.slug}
                  href={`/ebooks/${other.slug}`}
                  className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#110f1a] p-4 transition-colors hover:border-[#b9a5ff]/40"
                >
                  <EbookCover ebook={other} size="thumb" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-[1rem] font-bold text-white group-hover:text-[#cbbaff]">
                      {other.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] text-[#8b859e] tabular-nums">
                      {other.pdfPageCount} pages · ₹{other.priceInr}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1 text-[13px] font-semibold text-[#b9a5ff]">
                      View guide
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-center sm:flex-row sm:text-left">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-semibold text-white transition-colors hover:text-[#b9a5ff]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to ThinkEbooks home</span>
          </Link>
          <p className="text-[13px] text-[#8b859e]">
            Bookmark this page so you can re-download your PDFs anytime.
          </p>
        </div>
      </section>
    </div>
  );
}
