'use client';

import Link from 'next/link';
import {
  ArrowUpRight,
  Check,
  Heart,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { BuyNowAction } from '@/components/BuyNowAction';
import { EbookCover } from '@/components/EbookCover';
import { FinalCtaAndFooter } from '@/components/FinalCtaAndFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { useCart } from '@/components/CartProvider';
import { useWishlist } from '@/components/WishlistProvider';

export default function WishlistPage() {
  const { items, removeFromWishlist } = useWishlist();
  const { hasItem, toggleItem } = useCart();

  return (
    <div className="flex min-h-screen flex-col bg-[#09080f] text-[#f5f3ff]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
          Saved Guides
        </p>
        <h1 className="mt-2 font-display text-[clamp(2.2rem,4vw,3rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-white">
          Your wishlist
        </h1>
        <p className="mt-2 text-[15px] text-[#9c96b0] tabular-nums">
          {items.length} {items.length === 1 ? 'ebook' : 'ebooks'} saved for later.
        </p>

        {items.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#12101c] p-12 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#b9a5ff]/25 bg-[#b9a5ff]/10 text-[#b9a5ff]">
              <Heart className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="font-display text-[1.35rem] font-bold text-white">
              No saved ebooks yet
            </h2>
            <p className="mx-auto mt-2 max-w-[40ch] text-[14.5px] leading-[1.6] text-[#9c96b0]">
              Tap the heart icon on any ThinkEbooks guide to keep it saved here for later.
            </p>
            <Link
              href="/#bestsellers"
              className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#b9a5ff] px-6 py-2.5 text-[14.5px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cbbaff]"
            >
              <span>Explore eBooks</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((book) => {
              const inCart = hasItem(book.slug);
              return (
                <article
                  key={book.slug}
                  className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#110f1a]"
                >
                  <div className="relative flex h-[250px] items-center justify-center bg-[radial-gradient(ellipse_at_50%_40%,rgba(130,98,225,0.2)_0%,rgba(20,17,32,0.95)_75%)] p-6">
                    <button
                      type="button"
                      onClick={() => removeFromWishlist(book.slug)}
                      aria-label={`Remove ${book.title} from wishlist`}
                      className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/[0.12] bg-[#0b0913]/85 text-[#9c96b0] transition-colors hover:border-red-400/40 hover:text-red-300"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <Link href={`/ebooks/${book.slug}`}>
                      <EbookCover
                        ebook={book}
                        size="card"
                        className={
                          book.coverWidth / book.coverHeight >= 0.74
                            ? 'h-[195px] w-[156px]'
                            : 'h-[195px] w-[130px]'
                        }
                      />
                    </Link>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[11px] font-semibold tracking-[0.12em] text-[#b9a5ff] uppercase">
                      {book.categoryLabel}
                    </p>
                    <Link href={`/ebooks/${book.slug}`} className="mt-2">
                      <h2 className="font-display text-[1.2rem] font-bold text-white hover:text-[#cbbaff]">
                        {book.title}
                      </h2>
                    </Link>
                    <p className="mt-1.5 text-[13.5px] text-[#9c96b0] tabular-nums">
                      {book.pdfPageCount} pages · {book.pdfFileSize} PDF
                    </p>

                    <div className="mt-auto pt-5">
                      <p className="mb-3 font-display text-[1.6rem] font-extrabold text-white tabular-nums">
                        ₹{book.priceInr}
                      </p>
                      <div className="space-y-2.5">
                        <BuyNowAction
                          ebook={book}
                          className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#b9a5ff] px-5 py-2.5 text-[14.5px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cbbaff]"
                        >
                          <span>Buy Now</span>
                          <ArrowUpRight className="h-4 w-4" strokeWidth={2.3} aria-hidden="true" />
                        </BuyNowAction>
                        <button
                          type="button"
                          onClick={() => toggleItem(book.slug)}
                          aria-pressed={inCart}
                          className={`inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-5 py-2 text-[13.5px] font-semibold transition-colors ${
                            inCart
                              ? 'border-[#b9a5ff]/45 bg-[#b9a5ff]/[0.12] text-[#dfd5ff]'
                              : 'border-white/[0.12] text-[#e5e0f4] hover:border-[#b9a5ff]/45'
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
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <FinalCtaAndFooter />
    </div>
  );
}
