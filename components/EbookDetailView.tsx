'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Asterisk,
  BookOpen,
  Brain,
  Check,
  Clock,
  Code2,
  Command,
  Compass,
  CreditCard,
  FileText,
  GraduationCap,
  Info,
  Layers,
  Shield,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  Workflow,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { EbookProduct, EbookTopicIcon } from '@/lib/ebooks';
import { EbookCover } from './EbookCover';
import { FaqSection } from './FaqSection';
import { FinalCtaAndFooter } from './FinalCtaAndFooter';

const TOPIC_ICON_MAP: Record<EbookTopicIcon, typeof Sparkles> = {
  sparkles: Sparkles,
  clock: Clock,
  command: Command,
  workflow: Workflow,
  code: Code2,
  book: BookOpen,
  brain: Brain,
  layers: Layers,
  graduation: GraduationCap,
  target: Target,
  compass: Compass,
  shield: Shield,
};

interface EbookDetailViewProps {
  ebook: EbookProduct;
  otherBooks: EbookProduct[];
}

export function EbookDetailView({ ebook, otherBooks }: EbookDetailViewProps) {
  const [showSetupNote, setShowSetupNote] = useState(false);
  let hasPaymentLink = false;
  try {
    const parsed = new URL(ebook.paymentLinkUrl);
    hasPaymentLink = parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    hasPaymentLink = false;
  }

  return (
    <>
      <main>
        {/* Split Product Hero */}
        <section className="relative overflow-hidden border-b border-[#0b1640]/[0.06] bg-[#f6f8fc]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(13,71,200,0.13)_0%,rgba(246,248,252,0)_72%)] blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-[-40px] h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(234,88,12,0.09)_0%,rgba(246,248,252,0)_72%)] blur-2xl"
          />

          <div className="relative mx-auto max-w-[1180px] px-5 pt-8 pb-16 sm:px-8 sm:pt-10 sm:pb-22">
            {/* Breadcrumb */}
            <Link
              href="/ebooks"
              className="mb-8 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#46506b] transition-colors hover:text-[#0d47c8]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All eBooks</span>
            </Link>

            <div className="grid items-center gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10">
              {/* Left — Copy & CTA */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="mb-4 text-[12px] font-semibold tracking-[0.14em] text-[#c2410c] uppercase">
                  {ebook.eyebrow}
                </p>

                <h1 className="font-display text-[clamp(2.45rem,5vw,4rem)] leading-[1.04] font-extrabold tracking-[-0.035em] text-[#0b1640] [text-wrap:balance]">
                  {ebook.headlineLine1}
                  <br />
                  <span className="bg-gradient-to-r from-[#0d47c8] via-[#4f3287] to-[#ea580c] bg-clip-text text-transparent">
                    {ebook.headlineAccent}
                  </span>
                </h1>

                <p className="mt-5 max-w-[52ch] text-[16.5px] leading-[1.68] text-[#46506b] sm:text-[17.5px]">
                  {ebook.subtitle}
                </p>

                {ebook.editionNotice && (
                  <p className="mt-4 flex max-w-[52ch] items-start gap-2 rounded-xl border border-[#ea580c]/25 bg-[#fff7f1] px-4 py-3 text-[13.5px] leading-[1.55] font-medium text-[#9a3412]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#ea580c]" aria-hidden="true" />
                    <span>{ebook.editionNotice}</span>
                  </p>
                )}

                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] font-medium text-[#46506b]">
                  <span className="tabular-nums font-semibold text-[#0b1640]">
                    ₹{ebook.priceInr} one-time
                  </span>
                  <span aria-hidden="true" className="text-[#0b1640]/25">
                    ·
                  </span>
                  <span className="tabular-nums">{ebook.pdfPageCount} pages</span>
                  <span aria-hidden="true" className="text-[#0b1640]/25">
                    ·
                  </span>
                  <span className="tabular-nums">PDF ({ebook.pdfFileSize})</span>
                </div>

                <div className="mt-7 flex w-full max-w-[300px] flex-col gap-2.5">
                  {hasPaymentLink ? (
                    <a
                      href={ebook.paymentLinkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#ea580c] to-[#d9480f] px-7 py-3.5 text-[15.5px] font-semibold text-white shadow-[0_14px_28px_-14px_rgba(234,88,12,0.55)] transition-all duration-150 hover:from-[#c2410c] hover:to-[#b4390a] active:scale-[0.98] whitespace-nowrap"
                    >
                      <span>Buy Now · ₹{ebook.priceInr}</span>
                      <ArrowRight className="h-4.5 w-4.5" strokeWidth={2.2} aria-hidden="true" />
                    </a>
                  ) : (
                    <a
                      href="#buy"
                      className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#ea580c] to-[#d9480f] px-7 py-3.5 text-[15.5px] font-semibold text-white shadow-[0_14px_28px_-14px_rgba(234,88,12,0.55)] transition-all duration-150 hover:from-[#c2410c] hover:to-[#b4390a] active:scale-[0.98] whitespace-nowrap"
                    >
                      <span>Buy Now · ₹{ebook.priceInr}</span>
                      <ArrowRight className="h-4.5 w-4.5" strokeWidth={2.2} aria-hidden="true" />
                    </a>
                  )}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#0b1640]/[0.08] pt-5 text-[13px] font-medium text-[#46506b]">
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#0d47c8]" aria-hidden="true" />
                    <span>Secure Razorpay checkout</span>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Smartphone className="h-4 w-4 text-[#0d47c8]" aria-hidden="true" />
                    <span>Phone, tablet &amp; desktop</span>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <FileText className="h-4 w-4 text-[#0d47c8]" aria-hidden="true" />
                    <span>Instant PDF delivery</span>
                  </span>
                </div>
              </motion.div>

              {/* Right — Cover Visual */}
              <div className="relative mx-auto flex w-full max-w-[490px] items-center justify-center py-6 sm:py-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-2 top-1/2 h-[300px] w-[300px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(13,71,200,0.22)_0%,rgba(246,248,252,0)_72%)] blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 top-1/3 h-[280px] w-[280px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(234,88,12,0.2)_0%,rgba(246,248,252,0)_72%)] blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-[#0b1640]/[0.07] sm:h-[420px] sm:w-[420px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-[265px] w-[265px] rounded-full border border-dashed border-[#ea580c]/25 sm:h-[330px] sm:w-[330px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-5 left-1/2 h-8 w-[200px] -translate-x-1/2 rounded-full bg-[#0b1640]/22 blur-xl sm:bottom-8 sm:w-[240px]"
                />

                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -6 }}
                  className="relative z-10 transition-transform duration-300"
                >
                  <EbookCover ebook={ebook} priority size="hero" />
                </motion.div>

                {/* Floating editorial note — Top right */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-6 right-0 z-20 hidden items-center gap-3 rounded-xl border border-[#0b1640]/[0.08] bg-white/95 px-4 py-3 shadow-[0_14px_30px_-16px_rgba(11,22,64,0.24)] backdrop-blur-sm sm:flex"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#ea580c]/12 text-[#ea580c]">
                    <Asterisk className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <span className="leading-tight">
                    <strong className="block text-[13px] font-semibold text-[#0b1640]">
                      {ebook.floatingTop.title}
                    </strong>
                    <small className="block text-[11.5px] text-[#46506b]">
                      {ebook.floatingTop.subtitle}
                    </small>
                  </span>
                </motion.div>

                {/* Floating editorial note — Bottom left */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute bottom-5 left-0 z-20 hidden items-center gap-3 rounded-xl border border-[#0b1640]/[0.08] bg-white/95 px-4 py-3 shadow-[0_14px_30px_-16px_rgba(11,22,64,0.24)] backdrop-blur-sm sm:flex"
                >
                  <span className="flex h-8 shrink-0 items-center justify-center rounded-lg bg-[#0b1640] px-2 font-display text-[11px] font-bold text-[#fb923c] tabular-nums">
                    {ebook.floatingBottom.badge}
                  </span>
                  <span className="leading-tight">
                    <strong className="block text-[13px] font-semibold text-[#0b1640]">
                      {ebook.floatingBottom.title}
                    </strong>
                    <small className="block text-[11.5px] text-[#46506b]">
                      {ebook.floatingBottom.subtitle}
                    </small>
                  </span>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Audience strip + 4-card Topics grid */}
        <section id="inside" className="mx-auto max-w-[1180px] scroll-mt-20 px-5 py-18 sm:px-8 sm:py-24">
          <p className="mb-10 border-b border-[#0b1640]/[0.08] pb-6 text-[13px] font-medium text-[#46506b]">
            <span className="mr-3 text-[11.5px] font-semibold tracking-[0.12em] text-[#0d47c8] uppercase">
              Built for
            </span>
            {ebook.audience}
          </p>

          <div className="max-w-[650px]">
            <p className="mb-3 text-[12px] font-semibold tracking-[0.14em] text-[#c2410c] uppercase">
              Inside the eBook
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#0b1640] [text-wrap:balance]">
              {ebook.topicsHeading}{' '}
              <span className="text-[#0d47c8]">{ebook.topicsAccent}</span>
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.65] text-[#46506b]">
              {ebook.topicsSubheading}
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ebook.topics.map((topic) => {
              const Icon = TOPIC_ICON_MAP[topic.icon];
              return (
                <article
                  key={topic.number}
                  className={
                    topic.featured
                      ? 'flex flex-col rounded-2xl bg-[linear-gradient(145deg,#081236_0%,#0d47c8_72%,#c2410c_145%)] p-6 text-white shadow-[0_22px_46px_-26px_rgba(11,22,64,0.48)]'
                      : 'flex flex-col rounded-2xl border border-[#0b1640]/[0.08] bg-white p-6 shadow-[0_14px_34px_-28px_rgba(11,22,64,0.2)]'
                  }
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={
                        topic.featured
                          ? 'flex h-10 w-10 items-center justify-center rounded-xl bg-white/14 text-[#fb923c]'
                          : 'flex h-10 w-10 items-center justify-center rounded-xl bg-[#eef3fc] text-[#0d47c8]'
                      }
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <span
                      className={
                        topic.featured
                          ? 'font-display text-[13px] font-bold text-white/60 tabular-nums'
                          : 'font-display text-[13px] font-bold text-[#646f8a] tabular-nums'
                      }
                    >
                      {topic.number}
                    </span>
                  </div>

                  <h3
                    className={
                      topic.featured
                        ? 'mt-6 font-display text-[1.18rem] leading-snug font-bold text-white'
                        : 'mt-6 font-display text-[1.18rem] leading-snug font-bold text-[#0b1640]'
                    }
                  >
                    {topic.title}
                  </h3>
                  <p
                    className={
                      topic.featured
                        ? 'mt-2.5 text-[14.5px] leading-[1.6] text-white/80'
                        : 'mt-2.5 text-[14.5px] leading-[1.6] text-[#46506b]'
                    }
                  >
                    {topic.description}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Full Table of Contents overview from the real PDF */}
          <div
            id="contents"
            className="mt-14 scroll-mt-24 rounded-2xl border border-[#0b1640]/[0.08] bg-white p-6 sm:p-9"
          >
            <div className="flex flex-col justify-between gap-2 border-b border-[#0b1640]/[0.08] pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11.5px] font-semibold tracking-[0.14em] text-[#c2410c] uppercase">
                  Contents overview
                </p>
                <h3 className="mt-1.5 font-display text-[1.45rem] font-bold tracking-[-0.02em] text-[#0b1640]">
                  {ebook.partsHeading}
                </h3>
              </div>
              <span className="text-[13px] font-medium text-[#646f8a] tabular-nums">
                {ebook.pdfPageCount} pages · {ebook.pdfFileSize}
              </span>
            </div>

            <div className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {ebook.parts.map((part) => (
                <div key={part.num} className="leading-snug">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11.5px] font-semibold tracking-[0.08em] text-[#0d47c8] uppercase tabular-nums">
                      {part.num}
                    </span>
                    {part.pages && (
                      <span className="text-[11.5px] text-[#646f8a] tabular-nums">
                        {part.pages}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[14.5px] text-[#0b1640]/88">{part.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dark Navy Benefits Band */}
        <section
          id="benefits"
          className="relative overflow-hidden bg-[linear-gradient(135deg,#081236_0%,#0d2163_58%,#131f52_100%)] py-20 text-white sm:py-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 top-0 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(234,88,12,0.22)_0%,transparent_72%)] blur-2xl"
          />

          <div className="relative mx-auto grid max-w-[1180px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <p className="mb-3 text-[12px] font-semibold tracking-[0.14em] text-[#fb923c] uppercase">
                {ebook.benefitsEyebrow}
              </p>
              <h2 className="font-display text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.08] font-bold tracking-[-0.03em] text-white [text-wrap:balance]">
                {ebook.benefitsHeading}
              </h2>

              <ul className="mt-8 space-y-5">
                {ebook.benefits.map((benefit) => (
                  <li key={benefit.title} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#fb923c]/18 text-[#fb923c]">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.8} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-[1.05rem] font-semibold text-white">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-[15px] leading-[1.6] text-white/75">
                        {benefit.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="rounded-2xl border border-white/12 bg-white/[0.06] p-7 backdrop-blur-sm sm:p-9">
              <p className="text-[11.5px] font-semibold tracking-[0.14em] text-[#fb923c] uppercase">
                From the guide
              </p>
              <blockquote className="mt-4 font-display text-[clamp(1.4rem,2.3vw,1.8rem)] leading-[1.28] font-bold tracking-[-0.02em] text-white">
                “{ebook.quote.text}”
              </blockquote>
              <p className="mt-6 border-t border-white/14 pt-5 text-[13.5px] text-white/70 tabular-nums">
                {ebook.quote.caption}
              </p>
              {ebook.disclaimer && (
                <p className="mt-3 text-[12.5px] leading-[1.55] text-white/55">
                  {ebook.disclaimer}
                </p>
              )}
            </aside>
          </div>
        </section>

        {/* Purchase Card Section */}
        <section
          id="buy"
          className="mx-auto max-w-[1180px] scroll-mt-20 px-5 py-20 sm:px-8 sm:py-26"
        >
          <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div>
              <p className="mb-3 text-[12px] font-semibold tracking-[0.14em] text-[#c2410c] uppercase">
                Your next step starts here
              </p>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] font-bold tracking-[-0.03em] text-[#0b1640] [text-wrap:balance]">
                Get the guide.{' '}
                <span className="text-[#0d47c8]">Keep moving forward.</span>
              </h2>
              <p className="mt-4 max-w-[44ch] text-[16px] leading-[1.68] text-[#46506b]">
                One small purchase. A practical PDF resource you can open anytime on your phone, tablet, or computer.
              </p>

              <p className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-[#0b1640]">
                <ShieldCheck className="h-4.5 w-4.5 text-[#0d47c8]" aria-hidden="true" />
                <span>Secure checkout powered by Razorpay</span>
              </p>
            </div>

            <div className="rounded-2xl border border-[#0b1640]/[0.09] bg-white p-6 shadow-[0_26px_64px_-34px_rgba(11,22,64,0.28)] sm:p-8">
              <div className="flex items-center gap-5 border-b border-[#0b1640]/[0.08] pb-6">
                <EbookCover ebook={ebook} size="thumb" />
                <div className="min-w-0">
                  <p className="text-[11.5px] font-semibold tracking-[0.1em] text-[#0d47c8] uppercase">
                    {ebook.edition} · {ebook.formatLabel}
                  </p>
                  <h3 className="mt-1 font-display text-[1.28rem] leading-snug font-bold text-[#0b1640]">
                    {ebook.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] text-[#646f8a] tabular-nums">
                    {ebook.pdfPageCount} pages · {ebook.pdfFileSize} PDF
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-baseline justify-between gap-4">
                <div>
                  <span className="block text-[12px] font-semibold tracking-[0.06em] text-[#646f8a] uppercase">
                    One-time price
                  </span>
                  <div className="mt-1 flex items-baseline gap-0.5 font-display text-[#0b1640] tabular-nums">
                    <span className="text-[2.45rem] leading-none font-extrabold tracking-[-0.03em]">
                      ₹{ebook.priceInr}
                    </span>
                    <span className="text-[1.1rem] font-semibold text-[#646f8a]">.00</span>
                  </div>
                </div>
                <span className="text-[13px] font-medium text-[#646f8a]">
                  No recurring fees
                </span>
              </div>

              {hasPaymentLink ? (
                <a
                  href={ebook.paymentLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#ea580c] to-[#d9480f] px-7 py-3.5 text-[15.5px] font-semibold text-white shadow-[0_14px_28px_-14px_rgba(234,88,12,0.55)] transition-all duration-150 hover:from-[#c2410c] hover:to-[#b4390a] active:scale-[0.99]"
                >
                  <span>Buy Now · ₹{ebook.priceInr}</span>
                  <ArrowRight className="h-4.5 w-4.5" strokeWidth={2.2} aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSetupNote(true)}
                  className="mt-7 inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#ea580c] to-[#d9480f] px-7 py-3.5 text-[15.5px] font-semibold text-white shadow-[0_14px_28px_-14px_rgba(234,88,12,0.55)] transition-all duration-150 hover:from-[#c2410c] hover:to-[#b4390a] active:scale-[0.99]"
                >
                  <span>Buy Now · ₹{ebook.priceInr}</span>
                  <ArrowRight className="h-4.5 w-4.5" strokeWidth={2.2} aria-hidden="true" />
                </button>
              )}

              <p className="mt-4 flex items-center justify-center gap-2 text-[12.5px] font-medium text-[#46506b]">
                <CreditCard className="h-3.5 w-3.5 text-[#646f8a]" aria-hidden="true" />
                <span>UPI · Cards · Netbanking · Wallets</span>
              </p>

              <p className="mt-2 text-center text-[12px] text-[#646f8a]">
                Instant PDF download page available immediately after payment.
              </p>

              {!hasPaymentLink && (
                <div
                  role={showSetupNote ? 'status' : undefined}
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-[12.5px] leading-[1.55] transition-colors ${
                    showSetupNote
                      ? 'border-[#0d47c8]/35 bg-[#eef3fc] text-[#0b1640]'
                      : 'border-[#0b1640]/[0.08] bg-[#f6f8fc] text-[#46506b]'
                  }`}
                >
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0d47c8]"
                    aria-hidden="true"
                  />
                  <span>
                    Store owner setup: Add the ₹{ebook.priceInr} Razorpay Payment Link URL for{' '}
                    <strong>{ebook.title}</strong> via{' '}
                    <code className="font-mono text-[11.5px] text-[#0b1640]">
                      {ebook.paymentEnvVar}
                    </code>{' '}
                    and set its post-payment redirect URL to{' '}
                    <code className="font-mono text-[11.5px] text-[#0b1640]">
                      {ebook.thankYouPath}
                    </code>
                    .
                  </span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Book-specific FAQs */}
        <div className="border-t border-[#0b1640]/[0.06] bg-white">
          <FaqSection
            items={ebook.faqs}
            subtitle={`Details about ${ebook.title}, payment, and digital download.`}
          />
        </div>

        {/* Cross-sell: Other ThinkEbooks guides */}
        <section className="mx-auto max-w-[1180px] px-5 py-18 sm:px-8 sm:py-22">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-[12px] font-semibold tracking-[0.14em] text-[#c2410c] uppercase">
                More from ThinkEbooks
              </p>
              <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.2rem)] leading-tight font-bold tracking-[-0.025em] text-[#0b1640]">
                Keep building your library.
              </h2>
            </div>
            <Link
              href="/ebooks"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0d47c8] transition-colors hover:text-[#ea580c]"
            >
              <span>View all 3 guides</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {otherBooks.map((other) => (
              <Link
                key={other.slug}
                href={`/ebooks/${other.slug}`}
                className="group flex items-center gap-5 rounded-2xl border border-[#0b1640]/[0.08] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0d47c8]/30 hover:shadow-[0_18px_38px_-26px_rgba(11,22,64,0.28)] sm:gap-6 sm:p-6"
              >
                <EbookCover ebook={other} size="thumb" />
                <div className="min-w-0 flex-1">
                  <p className="text-[11.5px] font-semibold tracking-[0.09em] text-[#0d47c8] uppercase tabular-nums">
                    {other.categoryLabel} · {other.pdfPageCount} pages
                  </p>
                  <h3 className="mt-1 font-display text-[1.15rem] leading-snug font-bold text-[#0b1640] transition-colors group-hover:text-[#0d47c8]">
                    {other.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[14px] leading-[1.55] text-[#46506b]">
                    {other.cardSummary}
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="font-display text-[1.15rem] font-extrabold text-[#0b1640] tabular-nums">
                      ₹{other.priceInr}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#c2410c]">
                      View guide
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <FinalCtaAndFooter
        eyebrow={ebook.edition}
        headingLine1={ebook.title}
        headingLine2="Instant digital download."
        ctaLabel={`Get it now · ₹${ebook.priceInr}`}
        ctaHref="#buy"
      />
    </>
  );
}
