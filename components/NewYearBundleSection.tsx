'use client';

import Link from 'next/link';
import { ArrowUpRight, Check, Gift, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { BUNDLE_BOOKS, NEW_YEAR_BUNDLE_OFFER } from '@/lib/ebooks';
import { useCart } from './CartProvider';
import { EbookCover } from './EbookCover';

export function NewYearBundleSection() {
  const { addBundle, isBundleApplied } = useCart();

  return (
    <section
      id="new-year-offer"
      aria-labelledby="new-year-offer-heading"
      className="relative overflow-hidden border-t border-amber-300/20 bg-[#0b0912]"
    >
      {/* Celebratory ambient glow */}
      <div
        aria-hidden="true"
        className="ny-glow pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.16)_0%,rgba(185,165,255,0.12)_42%,rgba(11,9,18,0)_74%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="ny-card relative overflow-hidden rounded-3xl border border-amber-300/35 bg-[linear-gradient(135deg,rgba(35,24,10,0.92)_0%,rgba(20,15,34,0.96)_48%,rgba(15,12,26,0.98)_100%)] p-7 shadow-[0_32px_90px_-28px_rgba(251,191,36,0.22)] sm:p-10 lg:p-12"
        >
          {/* Subtle top gold highlight rule */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[linear-gradient(90deg,transparent_0%,rgba(252,211,77,0.85)_35%,rgba(185,165,255,0.85)_65%,transparent_100%)]"
          />

          <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            {/* Left: Offer copy, checklist & CTA */}
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-300 px-3 py-1 font-display text-[11px] font-extrabold tracking-[0.14em] text-[#181105] uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{NEW_YEAR_BUNDLE_OFFER.label}</span>
                </span>
                <span className="rounded-lg border border-amber-300/35 bg-amber-300/10 px-3 py-1 text-[11.5px] font-bold tracking-[0.06em] text-amber-200 tabular-nums uppercase">
                  Save {NEW_YEAR_BUNDLE_OFFER.savingsPercent}% · ₹{NEW_YEAR_BUNDLE_OFFER.savingsInr} Off
                </span>
              </div>

              <h2
                id="new-year-offer-heading"
                className="mt-4 font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.06] font-extrabold tracking-[-0.035em] text-white"
              >
                Buy the AI Set of {NEW_YEAR_BUNDLE_OFFER.bookCount} for just{' '}
                <span className="font-serif-accent font-medium italic text-amber-300 tabular-nums">
                  ₹{NEW_YEAR_BUNDLE_OFFER.priceInr}
                </span>
              </h2>

              <p className="mt-3 max-w-[54ch] text-[15.5px] leading-[1.68] text-[#d5cde2]">
                Start the year with the complete ThinkEbooks AI library — all four AI digital PDF guides ({NEW_YEAR_BUNDLE_OFFER.totalPages} pages total) in one highlighted New Year bundle.
              </p>

              {/* Itemized 4-book checklist */}
              <ul className="mt-6 space-y-2.5 border-y border-white/[0.1] py-5">
                {BUNDLE_BOOKS.map((book) => (
                  <li
                    key={book.slug}
                    className="flex items-center justify-between gap-3 text-[14px]"
                  >
                    <Link
                      href={`/ebooks/${book.slug}`}
                      className="flex min-w-0 items-center gap-2.5 text-[#f2ecff] transition-colors hover:text-amber-200"
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-300/15 text-amber-300"
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                      </span>
                      <span className="truncate font-medium">{book.title}</span>
                    </Link>
                    <span className="flex shrink-0 items-center gap-2 text-[12.5px] tabular-nums">
                      <span className="hidden text-[#9c96b0] sm:inline">
                        {book.pdfPageCount}p
                      </span>
                      <span className="text-[#8b859e] line-through">₹{book.priceInr}</span>
                    </span>
                  </li>
                ))}
              </ul>

              {/* Highlighted Price Lockup */}
              <div className="mt-6 flex flex-wrap items-end justify-between gap-5">
                <div>
                  <span className="block text-[11px] font-semibold tracking-[0.14em] text-amber-200/90 uppercase">
                    New Year Bundle Price
                  </span>
                  <div className="mt-1 flex items-baseline gap-3">
                    <span className="font-display text-[clamp(2.5rem,4.5vw,3.3rem)] leading-none font-extrabold tracking-[-0.04em] text-amber-300 tabular-nums">
                      ₹{NEW_YEAR_BUNDLE_OFFER.priceInr}
                    </span>
                    <span className="text-[1.15rem] font-semibold text-white/45 line-through tabular-nums">
                      ₹{NEW_YEAR_BUNDLE_OFFER.regularTotalInr}
                    </span>
                    <span className="text-[13px] font-semibold text-emerald-300 tabular-nums">
                      You save ₹{NEW_YEAR_BUNDLE_OFFER.savingsInr}
                    </span>
                  </div>
                </div>
                <p className="text-[12.5px] text-[#b9b2cc] tabular-nums">
                  {NEW_YEAR_BUNDLE_OFFER.totalPages} pages · 4 PDFs · One-time payment
                </p>
              </div>

              {/* Actions */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => addBundle(true)}
                  className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-300 px-7 py-3 text-[15px] font-bold text-[#181105] shadow-[0_12px_30px_-10px_rgba(251,191,36,0.55)] transition-colors hover:bg-amber-200 tabular-nums"
                >
                  <Gift className="h-4.5 w-4.5" strokeWidth={2.2} aria-hidden="true" />
                  <span>
                    {isBundleApplied
                      ? `Open ₹${NEW_YEAR_BUNDLE_OFFER.priceInr} Bundle in Cart`
                      : `Get All 4 AI eBooks for ₹${NEW_YEAR_BUNDLE_OFFER.priceInr}`}
                  </span>
                  <ArrowUpRight className="h-4.5 w-4.5" strokeWidth={2.4} aria-hidden="true" />
                </button>

                <Link
                  href="/cart"
                  onClick={() => addBundle(false)}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-white/[0.16] bg-white/[0.04] px-6 py-3 text-[14.5px] font-semibold text-white transition-colors hover:border-amber-300/45 hover:text-amber-200"
                >
                  <span>Review bundle in cart</span>
                </Link>
              </div>

              <p className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] text-[#9c96b0]">
                <ShieldCheck className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <span>Discount applies automatically in cart whenever all 4 AI eBooks are added.</span>
              </p>
            </div>

            {/* Right: Fanned 4-cover visual stack */}
            <div className="relative flex min-h-[300px] items-center justify-center py-6 sm:min-h-[360px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.18)_0%,rgba(185,165,255,0.14)_48%,transparent_72%)]"
              />

              <div className="relative mx-auto flex h-[280px] w-full max-w-[420px] items-center justify-center sm:h-[330px]">
                {BUNDLE_BOOKS.map((book, idx) => {
                  const transforms = [
                    'z-10 -translate-x-[36%] translate-y-[6%] -rotate-[12deg] scale-[0.86]',
                    'z-20 -translate-x-[12%] -translate-y-[2%] -rotate-[4deg] scale-[0.94]',
                    'z-30 translate-x-[13%] translate-y-[3%] rotate-[5deg] scale-[0.96]',
                    'z-20 translate-x-[36%] translate-y-[8%] rotate-[13deg] scale-[0.86]',
                  ];
                  return (
                    <Link
                      key={book.slug}
                      href={`/ebooks/${book.slug}`}
                      aria-label={`View ${book.title}`}
                      className={`absolute transition-transform duration-300 hover:z-40 hover:-translate-y-2 hover:scale-100 hover:rotate-0 ${transforms[idx] ?? ''}`}
                    >
                      <EbookCover
                        ebook={book}
                        size="card"
                        className="h-auto w-[140px] ring-1 ring-white/15 sm:w-[168px]"
                      />
                    </Link>
                  );
                })}
              </div>

              <div className="absolute bottom-0 right-2 rounded-xl border border-amber-300/40 bg-[#171108]/95 px-4 py-2.5 text-center shadow-xl backdrop-blur sm:right-6">
                <span className="block font-display text-[10.5px] font-bold tracking-[0.14em] text-amber-200 uppercase">
                  Complete Set
                </span>
                <span className="block font-display text-[1.45rem] leading-tight font-extrabold text-amber-300 tabular-nums">
                  4 for ₹{NEW_YEAR_BUNDLE_OFFER.priceInr}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
