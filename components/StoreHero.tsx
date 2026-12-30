'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { EBOOKS } from '@/lib/ebooks';
import { EbookCover } from './EbookCover';

export function StoreHero() {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const featured = EBOOKS[featuredIndex];
  const prevBook = EBOOKS[(featuredIndex + EBOOKS.length - 1) % EBOOKS.length];
  const nextBook = EBOOKS[(featuredIndex + 1) % EBOOKS.length];

  return (
    <section className="relative overflow-hidden border-b border-white/[0.08]">
      {/* Deep radial violet glow matching dark bookstore reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_72%_42%,rgba(123,88,232,0.22)_0%,rgba(28,19,56,0.16)_42%,rgba(9,8,15,0)_76%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(185,165,255,0.09)_0%,rgba(9,8,15,0)_72%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto grid max-w-[1200px] items-center gap-12 px-5 pt-12 pb-12 sm:px-8 sm:pt-16 sm:pb-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:pt-20 lg:pb-20">
        {/* Left copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[580px]"
        >
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#b9a5ff]/25 bg-[#b9a5ff]/[0.07] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#cbbaff] uppercase">
            <Sparkles className="h-3 w-3 text-[#b9a5ff]" aria-hidden="true" />
            <span>The Digital Bookstore</span>
          </p>

          <h1 className="font-display text-[clamp(2.65rem,5.2vw,4.35rem)] leading-[1.02] font-extrabold tracking-[-0.035em] text-white">
            Knowledge Is Your{' '}
            <span className="font-serif-accent block font-medium italic tracking-[-0.015em] text-[#b9a5ff] text-[clamp(3.05rem,6.1vw,5.05rem)] leading-[0.98]">
              Greatest Investment.
            </span>
          </h1>

          <p className="mt-6 max-w-[46ch] text-[16px] leading-[1.68] text-[#a5a0b8] sm:text-[17px]">
            Discover practical, step-by-step AI and automation PDF guides built for real workflows. Your next skill upgrade is only a download away.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/#bestsellers"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#b9a5ff] px-6 py-3 text-[14.5px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cbbaff] whitespace-nowrap shrink-0"
            >
              <span>Explore eBooks</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.3} aria-hidden="true" />
            </Link>

            <Link
              href="/#categories"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/[0.14] bg-white/[0.02] px-6 py-3 text-[14.5px] font-semibold text-white transition-colors hover:border-[#b9a5ff]/45 hover:bg-white/[0.06] whitespace-nowrap shrink-0"
            >
              Browse categories
            </Link>
          </div>

          <p className="mt-7 flex items-center gap-2.5 text-[12.5px] font-medium text-[#8b859e]">
            <span className="h-2 w-2 rounded-full bg-[#b9a5ff]" aria-hidden="true" />
            <span>Instant access</span>
            <span aria-hidden="true" className="text-white/25">/</span>
            <span>Digital PDF eBooks</span>
            <span aria-hidden="true" className="text-white/25">/</span>
            <span>One-time payment</span>
          </p>
        </motion.div>

        {/* Right fanned 3-book stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto flex w-full max-w-[460px] flex-col items-center"
        >
          {/* Orbit rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[44%] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#b9a5ff]/[0.12] sm:h-[390px] sm:w-[390px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[44%] h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#b9a5ff]/[0.1]"
          />

          <div className="relative flex h-[320px] w-full items-center justify-center sm:h-[370px]">
            {/* Left back cover */}
            <button
              type="button"
              onClick={() => setFeaturedIndex((featuredIndex + EBOOKS.length - 1) % EBOOKS.length)}
              aria-label={`Preview ${prevBook.title}`}
              className="absolute left-2 top-1/2 z-10 -translate-y-1/2 -rotate-[12deg] cursor-pointer opacity-60 transition-all duration-300 hover:z-20 hover:opacity-90 hover:scale-[1.03] sm:left-4"
            >
              <EbookCover
                ebook={prevBook}
                size="card"
                className="h-[195px] sm:h-[225px]"
              />
            </button>

            {/* Right back cover */}
            <button
              type="button"
              onClick={() => setFeaturedIndex((featuredIndex + 1) % EBOOKS.length)}
              aria-label={`Preview ${nextBook.title}`}
              className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rotate-[11deg] cursor-pointer opacity-60 transition-all duration-300 hover:z-20 hover:opacity-90 hover:scale-[1.03] sm:right-4"
            >
              <EbookCover
                ebook={nextBook}
                size="card"
                className="h-[195px] sm:h-[225px]"
              />
            </button>

            {/* Featured center cover */}
            <Link
              href={`/ebooks/${featured.slug}`}
              className="relative z-20 transition-transform duration-300 hover:-translate-y-1.5"
            >
              <EbookCover
                ebook={featured}
                priority
                size="card"
                className="h-[275px] sm:h-[320px]"
              />
            </Link>
          </div>

          {/* Bottom featured meta strip */}
          <div className="relative z-20 mt-4 flex w-full items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
            <Link
              href={`/ebooks/${featured.slug}`}
              className="group min-w-0 rounded-xl border border-white/[0.1] bg-[#12101c]/90 px-4 py-2.5 transition-colors hover:border-[#b9a5ff]/40"
            >
              <span className="block text-[10.5px] font-semibold tracking-[0.14em] text-[#b9a5ff] uppercase">
                Featured Edition · ₹{featured.priceInr}
              </span>
              <span className="mt-0.5 block truncate text-[13.5px] font-semibold text-white group-hover:text-[#cbbaff]">
                {featured.title}
              </span>
            </Link>

            <div className="flex items-center gap-2 shrink-0">
              {EBOOKS.map((book, idx) => (
                <button
                  key={book.slug}
                  type="button"
                  onClick={() => setFeaturedIndex(idx)}
                  aria-label={`Select ${book.title}`}
                  className={`h-1.5 cursor-pointer rounded-full transition-all ${
                    idx === featuredIndex
                      ? 'w-5 bg-[#b9a5ff]'
                      : 'w-1.5 bg-white/25 hover:bg-white/45'
                  }`}
                />
              ))}
              <span className="ml-1 font-mono text-[12px] text-[#8b859e] tabular-nums">
                0{featuredIndex + 1} / 0{EBOOKS.length}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Trust strip */}
      <div className="relative z-10 border-t border-white/[0.08] bg-[#0b0913]/75">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="flex items-center justify-center gap-2.5 px-5 py-4 text-[13px] font-medium text-[#b5afc7]">
            <Zap className="h-4 w-4 text-[#b9a5ff]" aria-hidden="true" />
            <span>Instant PDF access after purchase</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 px-5 py-4 text-[13px] font-medium text-[#b5afc7]">
            <Smartphone className="h-4 w-4 text-[#b9a5ff]" aria-hidden="true" />
            <span>Read offline on any device</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 px-5 py-4 text-[13px] font-medium text-[#b5afc7]">
            <ShieldCheck className="h-4 w-4 text-[#b9a5ff]" aria-hidden="true" />
            <span>Secure Razorpay checkout</span>
          </div>
        </div>
      </div>
    </section>
  );
}
