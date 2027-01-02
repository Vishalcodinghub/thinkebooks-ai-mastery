'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EBOOKS } from '@/lib/ebooks';
import { EbookCover } from './EbookCover';

const AUTO_SLIDE_MS = 3800;

function getSignedOffset(index: number, activeIndex: number, length: number): number {
  let diff = (index - activeIndex + length) % length;
  if (diff > length / 2) diff -= length;
  return diff;
}

export function StoreHero() {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const count = EBOOKS.length;
  const featured = EBOOKS[featuredIndex];

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  const goNext = useCallback(() => {
    setFeaturedIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    setFeaturedIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const autoPlaying = !isPaused && !isHovered && !prefersReducedMotion;

  useEffect(() => {
    if (!autoPlaying) return;
    const timer = window.setInterval(goNext, AUTO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [autoPlaying, goNext]);

  return (
    <section className="relative overflow-hidden border-b border-white/[0.08]">
      {/* Deep radial violet glow matching dark bookstore reference */}
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_72%_42%,rgba(123,88,232,0.24)_0%,rgba(28,19,56,0.16)_42%,rgba(9,8,15,0)_76%)]"
      />
      <div
        aria-hidden="true"
        className="hero-glow-orb pointer-events-none absolute -left-32 top-10 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(185,165,255,0.09)_0%,rgba(9,8,15,0)_72%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto grid max-w-[1200px] items-center gap-12 px-5 pt-12 pb-12 sm:px-8 sm:pt-16 sm:pb-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:pt-20 lg:pb-20">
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

        {/* Right 3D auto-sliding ebook carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsHovered(true)}
          onBlurCapture={() => setIsHovered(false)}
          className="relative mx-auto flex w-full max-w-[560px] flex-col items-center"
          aria-roledescription="carousel"
          aria-label="Featured ThinkEbooks 3D showcase"
        >
          {/* Orbit rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[44%] h-[370px] w-[370px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#b9a5ff]/[0.14] sm:h-[448px] sm:w-[448px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[44%] h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#b9a5ff]/[0.1] sm:h-[316px] sm:w-[316px]"
          />
          {/* Floor reflection glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[79%] h-[76px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9b7cff]/25 blur-2xl"
          />

          {/* 3D Perspective Stage */}
          <div
            className="relative flex h-[396px] w-full items-center justify-center sm:h-[456px]"
            style={{ perspective: '1400px' }}
          >
            {/* Left / Right carousel controls */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous eBook"
              className="absolute left-0 top-1/2 z-40 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/[0.14] bg-[#0e0c18]/85 text-[#d8d3e8] backdrop-blur-sm transition-colors hover:border-[#b9a5ff]/55 hover:text-white sm:-left-2"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next eBook"
              className="absolute right-0 top-1/2 z-40 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/[0.14] bg-[#0e0c18]/85 text-[#d8d3e8] backdrop-blur-sm transition-colors hover:border-[#b9a5ff]/55 hover:text-white sm:-right-2"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            {EBOOKS.map((book, idx) => {
              const offset = getSignedOffset(idx, featuredIndex, count);
              const isCenter = offset === 0;
              const isLeft = offset === -1;
              const isRight = offset === 1;

              const animateState = isCenter
                ? {
                    x: '0%',
                    z: 0,
                    rotateY: 0,
                    rotateZ: 0,
                    scale: 1,
                    opacity: 1,
                  }
                : isLeft
                  ? {
                      x: '-64%',
                      z: -60,
                      rotateY: 26,
                      rotateZ: -3,
                      scale: 0.82,
                      opacity: 0.86,
                    }
                  : isRight
                    ? {
                        x: '64%',
                        z: -60,
                        rotateY: -26,
                        rotateZ: 3,
                        scale: 0.82,
                        opacity: 0.86,
                      }
                    : {
                        x: '0%',
                        z: -190,
                        rotateY: offset > 0 ? -18 : 18,
                        rotateZ: 0,
                        scale: 0.58,
                        opacity: 0,
                      };

              return (
                <motion.div
                  key={book.slug}
                  initial={false}
                  animate={animateState}
                  transition={{
                    type: 'spring',
                    stiffness: 195,
                    damping: 25,
                    mass: 0.9,
                  }}
                  style={{
                    zIndex: isCenter ? 30 : isLeft || isRight ? 20 : 10,
                    pointerEvents: isCenter || isLeft || isRight ? 'auto' : 'none',
                  }}
                  className="absolute flex items-center justify-center"
                  aria-hidden={!isCenter && !isLeft && !isRight}
                >
                  {isCenter ? (
                    <Link
                      href={`/ebooks/${book.slug}`}
                      className="group relative block transition-transform duration-300 hover:-translate-y-1.5"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-3 -z-10 rounded-2xl bg-[#b9a5ff]/20 opacity-70 blur-xl transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <EbookCover
                        ebook={book}
                        priority
                        highRes
                        size="hero"
                        className={
                          book.coverWidth / book.coverHeight >= 0.74
                            ? 'h-[330px] w-[264px] shadow-[0_36px_70px_-18px_rgba(0,0,0,0.85)] sm:h-[396px] sm:w-[317px] lg:w-[317px]'
                            : 'h-[330px] w-[220px] shadow-[0_36px_70px_-18px_rgba(0,0,0,0.85)] sm:h-[396px] sm:w-[264px] lg:w-[264px]'
                        }
                      />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setFeaturedIndex(idx)}
                      aria-label={`Preview ${book.title}`}
                      className="block cursor-pointer transition-opacity duration-200 hover:opacity-100"
                    >
                      <EbookCover
                        ebook={book}
                        priority={isLeft || isRight}
                        highRes
                        size="card"
                        className={
                          book.coverWidth / book.coverHeight >= 0.74
                            ? 'h-[292px] w-[234px] sm:h-[348px] sm:w-[278px]'
                            : 'h-[292px] w-[195px] sm:h-[348px] sm:w-[232px]'
                        }
                      />
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Bottom featured meta strip with live progress dots & play/pause */}
          <div className="relative z-20 mt-4 flex w-full items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
            <Link
              href={`/ebooks/${featured.slug}`}
              className="group min-w-0 flex-1 overflow-hidden rounded-xl border border-white/[0.1] bg-[#12101c]/90 px-4 py-2.5 transition-colors hover:border-[#b9a5ff]/40"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={featured.slug}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  <span className="block text-[10.5px] font-semibold tracking-[0.14em] text-[#b9a5ff] uppercase tabular-nums">
                    Featured Edition · ₹{featured.priceInr}
                  </span>
                  <span className="mt-0.5 block truncate text-[13.5px] font-semibold text-white group-hover:text-[#cbbaff]">
                    {featured.title}
                  </span>
                </motion.div>
              </AnimatePresence>
            </Link>

            <div className="flex shrink-0 items-center gap-2">
              <div className="flex items-center gap-1.5">
                {EBOOKS.map((book, idx) => {
                  const active = idx === featuredIndex;
                  return (
                    <button
                      key={book.slug}
                      type="button"
                      onClick={() => setFeaturedIndex(idx)}
                      aria-label={`Select ${book.title}`}
                      aria-current={active ? 'true' : undefined}
                      className={`relative h-1.5 cursor-pointer overflow-hidden rounded-full transition-all ${
                        active ? 'w-7 bg-white/20' : 'w-1.5 bg-white/25 hover:bg-white/45'
                      }`}
                    >
                      {active && (
                        <motion.span
                          key={`${featuredIndex}-${autoPlaying}`}
                          initial={{ scaleX: autoPlaying ? 0 : 1 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: autoPlaying ? AUTO_SLIDE_MS / 1000 : 0.2,
                            ease: 'linear',
                          }}
                          style={{ transformOrigin: 'left center' }}
                          className="absolute inset-0 block bg-[#b9a5ff]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Resume auto-slide' : 'Pause auto-slide'}
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/[0.12] bg-[#12101c] text-[#b5afc7] transition-colors hover:border-[#b9a5ff]/45 hover:text-white"
              >
                {isPaused ? (
                  <Play className="h-3 w-3 translate-x-[0.5px]" aria-hidden="true" />
                ) : (
                  <Pause className="h-3 w-3" aria-hidden="true" />
                )}
              </button>

              <span className="font-mono text-[12px] text-[#8b859e] tabular-nums">
                0{featuredIndex + 1} / 0{count}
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
