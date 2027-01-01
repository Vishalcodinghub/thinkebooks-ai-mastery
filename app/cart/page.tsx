'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { EbookCover } from '@/components/EbookCover';
import { FinalCtaAndFooter } from '@/components/FinalCtaAndFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { useCart } from '@/components/CartProvider';
import { EBOOKS, NEW_YEAR_BUNDLE_OFFER } from '@/lib/ebooks';

export default function CartPage() {
  const {
    items,
    slugs,
    subtotalInr,
    discountInr,
    totalInr,
    isBundleApplied,
    remainingForBundleCount,
    addItem,
    addBundle,
    removeItem,
  } = useCart();
  const recommended = EBOOKS.filter((book) => !slugs.includes(book.slug));

  return (
    <div className="flex min-h-screen flex-col bg-[#09080f] text-[#f5f3ff]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
          01 · Cart
        </p>
        <h1 className="mt-2 font-display text-[clamp(2.2rem,4vw,3rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-white">
          Shopping cart
        </h1>
        <p className="mt-2 text-[15px] text-[#9c96b0] tabular-nums">
          {items.length} {items.length === 1 ? 'ebook' : 'ebooks'} in your cart.
        </p>

        {items.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#12101c] p-12 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#b9a5ff]/25 bg-[#b9a5ff]/10 text-[#b9a5ff]">
              <ShoppingBag className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="font-display text-[1.35rem] font-bold text-white">
              Your cart is empty
            </h2>
            <p className="mx-auto mt-2 max-w-[40ch] text-[14.5px] leading-[1.6] text-[#9c96b0]">
              Explore our practical AI and automation guides and add any titles you want to buy together.
            </p>
            <Link
              href="/#bestsellers"
              className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#b9a5ff] px-6 py-2.5 text-[14.5px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cbbaff]"
            >
              <span>Browse eBooks</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="mt-9 grid items-start gap-7 lg:grid-cols-[1.6fr_0.9fr]">
            <div className="space-y-6">
              {isBundleApplied ? (
                <div className="rounded-2xl border border-amber-300/40 bg-[linear-gradient(125deg,rgba(48,33,10,0.78)_0%,rgba(28,19,44,0.92)_100%)] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <Sparkles
                        className="mt-0.5 h-5 w-5 shrink-0 text-amber-300"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-display text-[11.5px] font-extrabold tracking-[0.14em] text-amber-300 uppercase">
                          {NEW_YEAR_BUNDLE_OFFER.label} Applied
                        </p>
                        <p className="mt-1 text-[14px] text-[#f5eedc]">
                          All {NEW_YEAR_BUNDLE_OFFER.bookCount} AI eBooks included for{' '}
                          <strong className="text-amber-300 tabular-nums">
                            ₹{NEW_YEAR_BUNDLE_OFFER.priceInr}
                          </strong>
                          {items.length > NEW_YEAR_BUNDLE_OFFER.bookCount
                            ? ` plus ${items.length - NEW_YEAR_BUNDLE_OFFER.bookCount} additional guide${items.length - NEW_YEAR_BUNDLE_OFFER.bookCount === 1 ? '' : 's'}`
                            : ''}{' '}
                          instead of{' '}
                          <span className="text-white/50 line-through tabular-nums">
                            ₹{subtotalInr}
                          </span>
                          . You save{' '}
                          <strong className="text-emerald-300 tabular-nums">
                            ₹{discountInr} ({NEW_YEAR_BUNDLE_OFFER.savingsPercent}% OFF)
                          </strong>
                          .
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-amber-300/35 bg-[linear-gradient(125deg,rgba(42,29,10,0.68)_0%,rgba(24,18,38,0.92)_100%)] p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="flex items-center gap-1.5 font-display text-[11.5px] font-extrabold tracking-[0.14em] text-amber-300 uppercase">
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                        <span>{NEW_YEAR_BUNDLE_OFFER.label}</span>
                      </p>
                      <p className="mt-1 text-[14px] text-[#f5eedc]">
                        Add {remainingForBundleCount} more AI{' '}
                        {remainingForBundleCount === 1 ? 'eBook' : 'eBooks'} to unlock the complete
                        AI Set of {NEW_YEAR_BUNDLE_OFFER.bookCount} for just{' '}
                        <strong className="text-amber-300 tabular-nums">
                          ₹{NEW_YEAR_BUNDLE_OFFER.priceInr}
                        </strong>{' '}
                        <span className="text-white/45 line-through tabular-nums">
                          ₹{NEW_YEAR_BUNDLE_OFFER.regularTotalInr}
                        </span>
                        .
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addBundle(false)}
                      className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-amber-300 px-4 py-2.5 text-[13px] font-bold text-[#181105] transition-colors hover:bg-amber-200 tabular-nums"
                    >
                      <span>
                        Upgrade to 4 for ₹{NEW_YEAR_BUNDLE_OFFER.priceInr}
                      </span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {/* Items card matching Screenshot 6 */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#12101c] p-6 sm:p-7">
                <h2 className="font-display text-[1.2rem] font-bold text-white">
                  {items.length === 1 ? 'Your ebook' : 'Your ebooks'}
                </h2>

                <ul className="mt-5 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  {items.map((book) => (
                    <li
                      key={book.slug}
                      className="flex items-center gap-5 py-5"
                    >
                      <Link href={`/ebooks/${book.slug}`} className="shrink-0">
                        <EbookCover ebook={book} size="thumb" />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/ebooks/${book.slug}`}
                          className="font-display text-[1.1rem] font-bold text-white hover:text-[#cbbaff]"
                        >
                          {book.title}
                        </Link>
                        <p className="mt-1 text-[13px] text-[#9c96b0]">{book.edition}</p>
                        <p className="mt-1 text-[11.5px] font-semibold tracking-[0.08em] text-[#b9a5ff] uppercase tabular-nums">
                          PDF · {book.pdfPageCount} pages
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2.5 shrink-0">
                        <span className="font-display text-[1.25rem] font-extrabold text-white tabular-nums">
                          ₹{book.priceInr}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeItem(book.slug)}
                          className="inline-flex cursor-pointer items-center gap-1 text-[12.5px] font-medium text-[#9c96b0] transition-colors hover:text-[#ffb4ab]"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-[13px] text-[#8b859e]">
                  Your ebook{items.length === 1 ? '' : 's'} will be ready to download immediately after payment.
                </p>
              </div>

              {/* Add another guide */}
              {recommended.length > 0 && (
                <div className="rounded-2xl border border-white/[0.08] bg-[#110f1a] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
                    Add another guide
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {recommended.map((book) => (
                      <div
                        key={book.slug}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0b0913] p-3.5"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[13.5px] font-semibold text-white">
                            {book.title}
                          </p>
                          <p className="text-[12px] text-[#8b859e] tabular-nums">
                            {book.pdfPageCount} pages · ₹{book.priceInr}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => addItem(book.slug, false)}
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[#b9a5ff]/35 bg-[#b9a5ff]/10 px-3 py-1.5 text-[12.5px] font-semibold text-[#cbbaff] transition-colors hover:bg-[#b9a5ff] hover:text-[#0b0914]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <Link
                href="/#bestsellers"
                className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#b9a5ff] hover:text-[#d4c7ff]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Continue shopping</span>
              </Link>
            </div>

            {/* Order summary card matching Screenshot 6 */}
            <aside className="rounded-2xl border border-white/[0.08] bg-[#12101c] p-6 sm:p-7 lg:sticky lg:top-[92px]">
              <h2 className="font-display text-[1.2rem] font-bold text-white">Order summary</h2>

              <div className="mt-5 space-y-3 border-b border-white/[0.08] pb-5 text-[14.5px]">
                <div className="flex items-center justify-between text-[#a5a0b8]">
                  <span>Subtotal</span>
                  <span
                    className={`font-semibold tabular-nums ${
                      isBundleApplied ? 'text-[#8b859e] line-through' : 'text-white'
                    }`}
                  >
                    ₹{subtotalInr}
                  </span>
                </div>
                {isBundleApplied && (
                  <div className="flex items-center justify-between text-emerald-300">
                    <span>{NEW_YEAR_BUNDLE_OFFER.label}</span>
                    <span className="font-semibold tabular-nums">−₹{discountInr}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-[#a5a0b8]">
                  <span>Delivery</span>
                  <span className="font-medium text-white">Digital · free</span>
                </div>
              </div>

              <div className="mt-5 flex items-baseline justify-between">
                <span className="font-display text-[1rem] font-bold text-white">Total</span>
                <span
                  className={`font-display text-[1.65rem] font-extrabold tabular-nums ${
                    isBundleApplied ? 'text-amber-300' : 'text-white'
                  }`}
                >
                  ₹{totalInr}
                </span>
              </div>

              <p className="mt-2 text-[12px] text-[#8b859e]">
                All prices in INR. One-time payment.
              </p>

              <Link
                href="/checkout"
                className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#b9a5ff] px-5 py-3 text-[14.5px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cbbaff]"
              >
                <span>Continue to checkout</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.3} aria-hidden="true" />
              </Link>
            </aside>
          </div>
        )}
      </main>

      <FinalCtaAndFooter />
    </div>
  );
}
