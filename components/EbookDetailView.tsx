'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Check,
  Heart,
  Info,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { NEW_YEAR_BUNDLE_OFFER, type EbookProduct } from '@/lib/ebooks';
import { BuyNowAction } from './BuyNowAction';
import { useCart } from './CartProvider';
import { EbookCover } from './EbookCover';
import { FaqSection } from './FaqSection';
import { useWishlist } from './WishlistProvider';

interface EbookDetailViewProps {
  ebook: EbookProduct;
  otherBooks: EbookProduct[];
}

export function EbookDetailView({ ebook, otherBooks }: EbookDetailViewProps) {
  const { hasItem, toggleItem, addBundle, isBundleApplied } = useCart();
  const { hasWishlisted, toggleWishlist } = useWishlist();

  const inCart = hasItem(ebook.slug);
  const wishlisted = hasWishlisted(ebook.slug);

  return (
    <div className="bg-[#09080f] text-[#f5f3ff]">
      {/* Hero split matching Screenshot 3 */}
      <section className="mx-auto max-w-[1200px] px-5 pt-8 pb-16 sm:px-8 sm:pt-10 sm:pb-20">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#bestsellers"
            className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#b9a5ff] transition-colors hover:text-[#d4c7ff]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to bestsellers</span>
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
              <li aria-current="page" className="text-[#cfc9e2]">
                {ebook.shortTitle}
              </li>
            </ol>
          </nav>
        </div>

        <div className="mt-7 grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          {/* Left framed cover stage */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[radial-gradient(ellipse_at_50%_42%,rgba(128,96,225,0.24)_0%,rgba(19,16,32,0.96)_76%)] p-8 sm:min-h-[450px] sm:p-12"
          >
            <span className="absolute left-5 top-5 text-[11px] font-semibold tracking-[0.14em] text-[#b5afc7]/80 uppercase">
              {ebook.edition} · ThinkEbooks
            </span>

            <div className="relative z-10 -rotate-[4deg] transition-transform duration-300 hover:rotate-0">
              <EbookCover ebook={ebook} priority size="hero" className="w-[210px] sm:w-[250px]" />
            </div>
          </motion.div>

          {/* Right purchase module */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
              {ebook.categoryLabel} <span className="mx-1.5 text-white/25">/</span> ThinkEbooks Edition
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.45rem)] leading-[1.06] font-extrabold tracking-[-0.035em] text-white">
              {ebook.title}
            </h1>

            <p className="mt-3 text-[15px] font-medium text-[#b5afc7]">
              {ebook.audience}
            </p>

            <p className="mt-5 max-w-[54ch] text-[16px] leading-[1.68] text-[#a5a0b8]">
              {ebook.subtitle}
            </p>

            {/* Clean metadata strip */}
            <div className="mt-6 flex flex-wrap items-center gap-2 text-[12.5px] font-medium text-[#d8d3e8]">
              <span className="rounded-lg border border-white/[0.1] bg-[#12101c] px-3 py-1.5">
                {ebook.formatLabel}
              </span>
              <span className="rounded-lg border border-white/[0.1] bg-[#12101c] px-3 py-1.5 tabular-nums">
                {ebook.pdfPageCount} pages
              </span>
              <span className="rounded-lg border border-white/[0.1] bg-[#12101c] px-3 py-1.5 tabular-nums">
                {ebook.pdfFileSize}
              </span>
              <span className="rounded-lg border border-white/[0.1] bg-[#12101c] px-3 py-1.5">
                English
              </span>
            </div>

            {ebook.editionNotice && (
              <p className="mt-4 flex items-start gap-2 rounded-xl border border-[#b9a5ff]/25 bg-[#b9a5ff]/[0.07] px-3.5 py-2.5 text-[13px] text-[#e0d8fb]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#b9a5ff]" aria-hidden="true" />
                <span>{ebook.editionNotice}</span>
              </p>
            )}

            {/* Price */}
            <div className="mt-7 flex items-baseline gap-3">
              <span className="font-display text-[2.4rem] leading-none font-extrabold tracking-[-0.03em] text-white tabular-nums">
                ₹{ebook.priceInr}
              </span>
              <span className="text-[13px] font-medium text-[#8b859e]">
                One-time payment · Instant PDF
              </span>
            </div>

            {/* Buy Now ABOVE Add to Cart, plus Read Sample & Wishlist */}
            <div className="mt-6 max-w-[460px] space-y-2.5">
              <BuyNowAction
                ebook={ebook}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#b9a5ff] px-6 py-3 text-[15px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cbbaff]"
              >
                <span>Buy Now</span>
                <ArrowUpRight className="h-4.5 w-4.5" strokeWidth={2.3} aria-hidden="true" />
              </BuyNowAction>

              <button
                type="button"
                onClick={() => toggleItem(ebook.slug)}
                aria-pressed={inCart}
                className={`inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-6 py-3 text-[14.5px] font-semibold transition-colors ${
                  inCart
                    ? 'border-[#b9a5ff]/50 bg-[#b9a5ff]/[0.12] text-[#dfd5ff] hover:bg-[#b9a5ff]/[0.18]'
                    : 'border-white/[0.14] bg-[#12101c] text-white hover:border-[#b9a5ff]/45'
                }`}
              >
                {inCart ? (
                  <>
                    <Check className="h-4 w-4 text-[#b9a5ff]" strokeWidth={2.5} aria-hidden="true" />
                    <span>Added to Cart · Remove</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>

              <div className="grid grid-cols-2 gap-2.5 pt-0.5">
                <Link
                  href={`/ebooks/${ebook.slug}/sample`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-transparent px-4 py-2.5 text-[13.5px] font-semibold text-[#d8d3e8] transition-colors hover:border-[#b9a5ff]/40 hover:text-white"
                >
                  <BookOpen className="h-4 w-4 text-[#b9a5ff]" aria-hidden="true" />
                  <span>Read sample</span>
                </Link>

                <button
                  type="button"
                  onClick={() => toggleWishlist(ebook.slug)}
                  aria-pressed={wishlisted}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-[13.5px] font-semibold transition-colors ${
                    wishlisted
                      ? 'border-[#b9a5ff]/50 bg-[#b9a5ff]/12 text-[#cbbaff]'
                      : 'border-white/[0.1] bg-transparent text-[#d8d3e8] hover:border-[#b9a5ff]/40 hover:text-white'
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${wishlisted ? 'fill-current text-[#b9a5ff]' : 'text-[#b9a5ff]'}`}
                    aria-hidden="true"
                  />
                  <span>{wishlisted ? 'Wishlisted' : 'Wishlist'}</span>
                </button>
              </div>
            </div>

            <div className="mt-4 max-w-[460px] rounded-xl border border-amber-300/35 bg-[linear-gradient(120deg,rgba(46,32,10,0.65)_0%,rgba(28,19,44,0.85)_100%)] p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 font-display text-[11px] font-bold tracking-[0.12em] text-amber-300 uppercase">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{NEW_YEAR_BUNDLE_OFFER.label}</span>
                  </p>
                  <p className="mt-0.5 text-[13px] font-semibold text-white">
                    Get all {NEW_YEAR_BUNDLE_OFFER.bookCount} AI eBooks for just{' '}
                    <span className="text-amber-300 tabular-nums">
                      ₹{NEW_YEAR_BUNDLE_OFFER.priceInr}
                    </span>{' '}
                    <span className="text-white/45 line-through tabular-nums">
                      ₹{NEW_YEAR_BUNDLE_OFFER.regularTotalInr}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => addBundle(true)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg bg-amber-300 px-3 py-1.5 text-[12px] font-bold text-[#181105] transition-colors hover:bg-amber-200 tabular-nums"
                >
                  <span>
                    {isBundleApplied
                      ? 'View Bundle'
                      : `Save ₹${NEW_YEAR_BUNDLE_OFFER.savingsInr}`}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                </button>
              </div>
            </div>

            <p className="mt-4 text-[13px] text-[#8b859e]">
              Instant access after Razorpay payment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Inside the book — 2-card split matching Screenshot 3 */}
      <section className="border-t border-white/[0.08] bg-[#0c0a14]">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
            The Edition
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-white">
            Inside the book
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/[0.08] bg-[#12101c] p-7">
              <h3 className="font-display text-[1.2rem] font-bold text-white">About the book</h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#a5a0b8]">
                {ebook.cardSummary} {ebook.topicsSubheading}
              </p>
              {ebook.disclaimer && (
                <p className="mt-4 border-t border-white/[0.08] pt-4 text-[12.5px] text-[#8b859e]">
                  {ebook.disclaimer}
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#12101c] p-7">
              <h3 className="font-display text-[1.2rem] font-bold text-white">
                What you’ll learn
              </h3>
              <ul className="mt-4 space-y-3">
                {ebook.topics.map((topic) => (
                  <li key={topic.number} className="flex items-start gap-2.5 text-[14.5px] leading-[1.55] text-[#e0dbf0]">
                    <Sparkles
                      className="mt-1 h-4 w-4 shrink-0 text-[#b9a5ff]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-white">{topic.title}</strong> —{' '}
                      <span className="text-[#a5a0b8]">{topic.description}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Chapters / parts overview */}
          <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#12101c] p-7">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <h3 className="font-display text-[1.2rem] font-bold text-white">
                {ebook.partsHeading}
              </h3>
              <span className="text-[12.5px] text-[#8b859e] tabular-nums">
                {ebook.pdfStructureLabel}
              </span>
            </div>
            <div className="mt-5 grid gap-4 border-t border-white/[0.08] pt-5 sm:grid-cols-2 lg:grid-cols-3">
              {ebook.parts.map((part) => (
                <div key={part.num}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold tracking-[0.1em] text-[#b9a5ff] uppercase">
                      {part.num}
                    </span>
                    {part.pages && (
                      <span className="text-[11px] text-[#7d7794] tabular-nums">{part.pages}</span>
                    )}
                  </div>
                  <p className="mt-1 text-[14px] leading-[1.5] text-[#c7c2d9]">{part.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqSection items={ebook.faqs} />

      {/* Other guides */}
      {otherBooks.length > 0 && (
        <section className="mx-auto max-w-[1200px] border-t border-white/[0.08] px-5 py-16 sm:px-8">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
            Keep exploring
          </p>
          <h2 className="mt-2 font-display text-[1.75rem] font-bold tracking-[-0.025em] text-white">
            More from ThinkEbooks
          </h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {otherBooks.map((other) => (
              <Link
                key={other.slug}
                href={`/ebooks/${other.slug}`}
                className="group flex items-center gap-5 rounded-2xl border border-white/[0.08] bg-[#110f1a] p-5 transition-colors hover:border-[#b9a5ff]/40"
              >
                <EbookCover ebook={other} size="thumb" />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#b9a5ff] uppercase">
                    {other.categoryLabel}
                  </p>
                  <h3 className="mt-1 font-display text-[1.1rem] font-bold text-white group-hover:text-[#cbbaff]">
                    {other.title}
                  </h3>
                  <p className="mt-1 text-[13px] text-[#8b859e] tabular-nums">
                    {other.pdfPageCount} pages · ₹{other.priceInr}
                  </p>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-[#7d7794] group-hover:text-[#b9a5ff]"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
