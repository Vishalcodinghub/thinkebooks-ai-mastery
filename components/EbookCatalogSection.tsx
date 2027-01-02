'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  Briefcase,
  Check,
  GraduationCap,
  Heart,
  Layers,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Wallet,
  Workflow,
} from 'lucide-react';
import { EBOOKS, type EbookCategory } from '@/lib/ebooks';
import { BuyNowAction } from './BuyNowAction';
import { useCart } from './CartProvider';
import { EbookCover } from './EbookCover';
import { useWishlist } from './WishlistProvider';

type FilterId = EbookCategory | 'prompting';

const CATEGORY_TILES: {
  id: FilterId;
  title: string;
  subtitle: string;
  icon: typeof Sparkles;
}[] = [
  { id: 'all', title: 'All Guides', subtitle: 'Full ThinkEbooks shelf', icon: Layers },
  { id: 'automation', title: 'Automation', subtitle: 'Zapier, Make & n8n', icon: Workflow },
  { id: 'claude', title: 'Claude AI', subtitle: 'Projects & Claude Code', icon: Bot },
  { id: 'students', title: 'Students', subtitle: 'Exam & recall prompts', icon: GraduationCap },
  { id: 'projects', title: 'AI Projects', subtitle: 'Portfolio & career builds', icon: Briefcase },
  { id: 'prompting', title: 'Prompting', subtitle: 'Frameworks & toolkits', icon: Sparkles },
  { id: 'social', title: 'Social & Creator', subtitle: 'YouTube, Reels & income', icon: TrendingUp },
  { id: 'finance', title: 'Personal Finance', subtitle: 'Budgets, debt & 30-day reset', icon: Wallet },
];

interface EbookCatalogSectionProps {
  asCatalogPage?: boolean;
}

export function EbookCatalogSection({ asCatalogPage = false }: EbookCatalogSectionProps) {
  const { hasItem, toggleItem } = useCart();
  const { hasWishlisted, toggleWishlist } = useWishlist();
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const visibleBooks = EBOOKS.filter((book) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'prompting') {
      return (
        book.slug === 'mastering-claude-2027' ||
        book.slug === 'students-ai-prompt-bible-part-1' ||
        book.slug === 'fifty-ai-projects-2027'
      );
    }
    return book.category === activeFilter;
  });

  const handleCategoryClick = (id: FilterId) => {
    setActiveFilter(id);
    const target = document.getElementById('bestsellers');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* 01 / THE CATALOG */}
      <section id="categories" className="mx-auto max-w-[1200px] scroll-mt-20 px-5 pt-20 pb-8 sm:px-8 sm:pt-24">
        <div className="mb-10 max-w-[640px]">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
            01 · The Catalog
          </p>
          {asCatalogPage ? (
            <h1 className="mt-2.5 font-display text-[clamp(2rem,3.8vw,2.85rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-white">
              Find your next rabbit hole.
            </h1>
          ) : (
            <h2 className="mt-2.5 font-display text-[clamp(2rem,3.8vw,2.85rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-white">
              Find your next rabbit hole.
            </h2>
          )}
          <p className="mt-3 text-[15.5px] leading-[1.6] text-[#9c96b0]">
            Explore focused digital guides built for how you study, work, create, and manage money.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORY_TILES.map((tile) => {
            const Icon = tile.icon;
            const isActive = activeFilter === tile.id;
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => handleCategoryClick(tile.id)}
                className={`group flex cursor-pointer items-start justify-between rounded-2xl border p-5 text-left transition-all duration-200 ${
                  isActive
                    ? 'border-[#b9a5ff]/55 bg-[#19152a]'
                    : 'border-white/[0.08] bg-[#110f1a] hover:border-[#b9a5ff]/35 hover:bg-[#161322]'
                }`}
              >
                <div>
                  <span
                    className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                      isActive
                        ? 'border-[#b9a5ff]/45 bg-[#b9a5ff]/15 text-[#cbbaff]'
                        : 'border-white/[0.08] bg-[#0b0913] text-[#b9a5ff] group-hover:border-[#b9a5ff]/30'
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  {asCatalogPage ? (
                    <h2 className="font-display text-[1.08rem] font-bold text-white">
                      {tile.title}
                    </h2>
                  ) : (
                    <h3 className="font-display text-[1.08rem] font-bold text-white">
                      {tile.title}
                    </h3>
                  )}
                  <p className="mt-1 text-[13.5px] text-[#8b859e]">{tile.subtitle}</p>
                </div>
                <ArrowUpRight
                  className="h-4.5 w-4.5 shrink-0 text-[#7d7794] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#b9a5ff]"
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* 02 / THE BESTSELLERS */}
      <section
        id="bestsellers"
        className="mx-auto max-w-[1200px] scroll-mt-20 px-5 pt-16 pb-20 sm:px-8 sm:pt-20 sm:pb-24"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
              02 · The Bestsellers
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(2rem,3.8vw,2.85rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-white">
              The guides everyone’s reading.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.6] text-[#9c96b0]">
              Practical ThinkEbooks PDF editions — instant download, one-time payment.
            </p>
          </div>

          {activeFilter !== 'all' && (
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="self-start cursor-pointer text-[13.5px] font-semibold text-[#b9a5ff] underline-offset-4 hover:underline sm:self-auto"
            >
              Show all {EBOOKS.length} guides
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleBooks.map((book, index) => {
            const inCart = hasItem(book.slug);
            const wishlisted = hasWishlisted(book.slug);

            return (
              <article
                key={book.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#110f1a] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b9a5ff]/35"
              >
                {/* Framed cover stage */}
                <div className="relative flex h-[288px] items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_40%,rgba(130,98,225,0.2)_0%,rgba(20,17,32,0.95)_75%)] p-6">
                  <span className="absolute left-4 top-4 text-[10.5px] font-semibold tracking-[0.14em] text-[#b5afc7]/80 uppercase tabular-nums">
                    0{index + 1} · ThinkEbooks
                  </span>

                  {/* Wishlist toggle */}
                  <button
                    type="button"
                    onClick={() => toggleWishlist(book.slug)}
                    aria-label={
                      wishlisted
                        ? `Remove ${book.title} from wishlist`
                        : `Add ${book.title} to wishlist`
                    }
                    aria-pressed={wishlisted}
                    className={`absolute right-4 top-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                      wishlisted
                        ? 'border-[#b9a5ff]/60 bg-[#b9a5ff] text-[#0b0914]'
                        : 'border-white/[0.14] bg-[#0b0913]/80 text-[#d8d3e8] hover:border-[#b9a5ff]/55 hover:text-[#b9a5ff]'
                    }`}
                  >
                    <Heart
                      className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  <Link
                    href={`/ebooks/${book.slug}`}
                    className="relative block transition-transform duration-300 group-hover:scale-[1.03]"
                  >
                    <EbookCover
                      ebook={book}
                      size="card"
                      className={
                        book.coverWidth / book.coverHeight >= 0.74
                          ? 'h-[260px] w-[208px]'
                          : 'h-[260px] w-[174px]'
                      }
                    />
                  </Link>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.12em] uppercase">
                    <span className="text-[#b9a5ff]">{book.categoryLabel}</span>
                    <span className="text-[#8b859e] tabular-nums">
                      {book.pdfPageCount} pages · PDF
                    </span>
                  </div>

                  <Link href={`/ebooks/${book.slug}`} className="mt-2.5 block">
                    <h3 className="font-display text-[1.28rem] leading-[1.22] font-bold tracking-[-0.02em] text-white transition-colors group-hover:text-[#cbbaff]">
                      {book.title}
                    </h3>
                  </Link>

                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#9c96b0]">
                    {book.cardSummary}
                  </p>

                  {/* Price & stacked Buy Now above Add to Cart */}
                  <div className="mt-auto pt-6">
                    <div className="mb-4 flex items-baseline justify-between border-t border-white/[0.08] pt-4">
                      <span className="font-display text-[1.7rem] leading-none font-extrabold tracking-[-0.03em] text-white tabular-nums">
                        ₹{book.priceInr}
                      </span>
                      <Link
                        href={`/ebooks/${book.slug}/sample`}
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#b5afc7] transition-colors hover:text-[#b9a5ff]"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Read sample</span>
                      </Link>
                    </div>

                    <div className="space-y-2.5">
                      {/* Buy Now directly ABOVE Add to Cart */}
                      <BuyNowAction
                        ebook={book}
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#b9a5ff] px-5 py-2.5 text-[14.5px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cbbaff]"
                      >
                        <span>Buy Now</span>
                        <ArrowUpRight className="h-4 w-4" strokeWidth={2.3} aria-hidden="true" />
                      </BuyNowAction>

                      {/* Add to Cart toggles add / remove directly */}
                      <button
                        type="button"
                        onClick={() => toggleItem(book.slug)}
                        aria-pressed={inCart}
                        className={`inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-5 py-2.5 text-[14px] font-semibold transition-colors ${
                          inCart
                            ? 'border-[#b9a5ff]/45 bg-[#b9a5ff]/[0.12] text-[#d6cbff] hover:bg-[#b9a5ff]/[0.18]'
                            : 'border-white/[0.12] bg-transparent text-[#e5e0f4] hover:border-[#b9a5ff]/40 hover:text-white'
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
      </section>
    </>
  );
}
