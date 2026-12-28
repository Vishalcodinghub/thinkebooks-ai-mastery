'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { EBOOKS, type EbookCategory } from '@/lib/ebooks';
import { cn } from '@/lib/utils';
import { EbookCover } from './EbookCover';

const FILTER_TABS: { id: EbookCategory; label: string }[] = [
  { id: 'all', label: 'All Guides' },
  { id: 'automation', label: 'Automation' },
  { id: 'claude', label: 'Claude AI' },
  { id: 'students', label: 'Students' },
];

interface EbookCatalogSectionProps {
  compactHeading?: boolean;
}

function isSafeCheckoutUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function EbookCatalogSection({ compactHeading = false }: EbookCatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<EbookCategory>('all');

  const filteredBooks =
    activeCategory === 'all'
      ? EBOOKS
      : EBOOKS.filter((book) => book.category === activeCategory);

  return (
    <section
      id="library"
      className="mx-auto max-w-[1180px] scroll-mt-20 px-5 py-18 sm:px-8 sm:py-24"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-[#0b1640]/[0.08] pb-8 md:flex-row md:items-end">
        <div>
          <p className="mb-3 text-[12px] font-semibold tracking-[0.14em] text-[#c2410c] uppercase">
            The Library
          </p>
          {compactHeading ? (
            <h1 className="font-display text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#0b1640] [text-wrap:balance]">
              All ThinkEbooks <span className="text-[#0d47c8]">guides.</span>
            </h1>
          ) : (
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#0b1640] [text-wrap:balance]">
              Choose your next <span className="text-[#0d47c8]">practical guide.</span>
            </h2>
          )}
          <p className="mt-3 max-w-[54ch] text-[15.5px] leading-[1.65] text-[#46506b]">
            Every eBook opens on its own page with full contents, honest scope details, and instant PDF delivery after checkout.
          </p>
        </div>

        {/* Clean underline category filter tabs */}
        <div
          role="tablist"
          aria-label="Filter eBooks by category"
          className="flex flex-wrap items-center gap-5"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(tab.id)}
                className={cn(
                  'relative cursor-pointer pb-2 text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d47c8]',
                  isSelected ? 'text-[#0b1640]' : 'text-[#646f8a] hover:text-[#0b1640]'
                )}
              >
                {tab.label}
                {isSelected && (
                  <motion.span
                    layoutId="catalog-filter-underline"
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#ea580c]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Uniform editorial product grid */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {filteredBooks.map((book, idx) => (
          <motion.article
            key={book.slug}
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#0b1640]/[0.08] bg-white shadow-[0_18px_42px_-30px_rgba(11,22,64,0.22)] transition-all duration-200 hover:-translate-y-1 hover:border-[#0d47c8]/28 hover:shadow-[0_24px_50px_-28px_rgba(11,22,64,0.32)]"
          >
            {/* Cover stage */}
            <Link
              href={`/ebooks/${book.slug}`}
              className="relative flex h-[288px] items-center justify-center overflow-hidden bg-[linear-gradient(155deg,#eef2fa_0%,#e4ebf8_55%,#f7efe8_100%)] p-6"
              aria-label={`Open ${book.title}`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(13,71,200,0.14)_0%,transparent_72%)]"
              />
              <div className="transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.02]">
                <EbookCover ebook={book} size="card" />
              </div>
            </Link>

            {/* Card details */}
            <div className="flex flex-1 flex-col p-6">
              <p className="text-[11.5px] font-semibold tracking-[0.09em] text-[#46506b] uppercase tabular-nums">
                <span className="text-[#0d47c8]">{book.categoryLabel}</span>
                <span className="mx-1.5 text-[#0b1640]/25">·</span>
                {book.pdfPageCount} pages
                <span className="mx-1.5 text-[#0b1640]/25">·</span>
                {book.pdfFileSize}
              </p>

              <h3 className="mt-2.5 font-display text-[1.28rem] leading-[1.22] font-bold tracking-[-0.02em] text-[#0b1640]">
                <Link
                  href={`/ebooks/${book.slug}`}
                  className="transition-colors hover:text-[#0d47c8]"
                >
                  {book.title}
                </Link>
              </h3>

              <p className="mt-2.5 text-[14.5px] leading-[1.62] text-[#46506b]">
                {book.cardSummary}
              </p>

              {book.editionNotice && (
                <p className="mt-3 text-[12.5px] font-medium text-[#c2410c]">
                  Part 1 PDF · Foundations + Prompts 1–50
                </p>
              )}

              <div className="mt-auto border-t border-[#0b1640]/[0.08] pt-5">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <span className="block text-[11px] font-semibold tracking-[0.08em] text-[#646f8a] uppercase">
                      One-time price
                    </span>
                    <span className="font-display text-[1.65rem] leading-none font-extrabold tracking-[-0.03em] text-[#0b1640] tabular-nums">
                      ₹{book.priceInr}
                    </span>
                  </div>

                  <Link
                    href={`/ebooks/${book.slug}`}
                    className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#0d47c8] transition-colors hover:text-[#ea580c] whitespace-nowrap shrink-0"
                  >
                    <span>Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-4">
                  {isSafeCheckoutUrl(book.paymentLinkUrl) ? (
                    <a
                      href={book.paymentLinkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#ea580c] to-[#d9480f] px-4 py-2 text-[14px] font-semibold text-white shadow-[0_12px_24px_-14px_rgba(234,88,12,0.6)] transition-all duration-150 hover:from-[#c2410c] hover:to-[#b4390a] active:scale-[0.99]"
                    >
                      <span>Buy Now · ₹{book.priceInr}</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={`/ebooks/${book.slug}#buy`}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#ea580c] to-[#d9480f] px-4 py-2 text-[14px] font-semibold text-white shadow-[0_12px_24px_-14px_rgba(234,88,12,0.6)] transition-all duration-150 hover:from-[#c2410c] hover:to-[#b4390a] active:scale-[0.99]"
                    >
                      <span>Buy Now · ₹{book.priceInr}</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
