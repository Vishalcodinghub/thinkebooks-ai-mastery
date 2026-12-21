'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  HardDriveDownload,
  Smartphone,
} from 'lucide-react';
import { motion } from 'motion/react';
import { EBOOK_CONFIG } from '@/lib/config';

const BOOK_MOCKUP_SRC = '/assets/ebook-mockup-transparent.png';

const INCLUDED_PARTS = [
  { num: 'Part 1–2', title: 'AI ecosystem, ChatGPT & daily productivity systems' },
  { num: 'Part 3–4', title: 'Business workflows, Zapier, Make, n8n & freelancing' },
  { num: 'Part 5–6', title: 'AI agents & 5 industry-specific workflow guides' },
  { num: 'Part 7', title: '5 complete step-by-step automation projects' },
  { num: 'Part 8–9', title: 'Monetization paths, responsible AI & future skills' },
  { num: 'Appendices', title: 'Tools directory, 50 prompts, checklists & glossary' },
];

export function ThankYouContent() {
  const searchParams = useSearchParams();
  const [downloaded, setDownloaded] = useState(false);

  const paymentId =
    searchParams.get('razorpay_payment_id') ||
    searchParams.get('payment_id') ||
    searchParams.get('ref') ||
    '';

  return (
    <div className="relative overflow-hidden">
      {/* Subtle dual-tone radial accents matching the cover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(13,71,200,0.12)_0%,rgba(246,248,252,0)_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(234,88,12,0.12)_0%,rgba(246,248,252,0)_72%)] blur-2xl"
      />

      <section className="relative z-10 mx-auto max-w-[1040px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24">
        {/* Confirmation header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-[660px] text-center"
        >
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0b1640_0%,#0d47c8_100%)] text-white shadow-[0_18px_36px_-14px_rgba(13,71,200,0.55)]">
            <CheckCircle2 className="h-8 w-8 text-[#fb923c]" strokeWidth={2} aria-hidden="true" />
          </div>

          <p className="mb-3 text-[12px] font-semibold tracking-[0.14em] text-[#c2410c] uppercase">
            Order confirmed <span className="mx-1.5 text-[#0b1640]/25">·</span> ThinkEbooks
          </p>

          <h1 className="font-display text-[clamp(2.3rem,4.6vw,3.5rem)] leading-[1.06] font-extrabold tracking-[-0.035em] text-[#0b1640] [text-wrap:balance]">
            Payment{' '}
            <span className="bg-gradient-to-r from-[#0d47c8] via-[#4f3287] to-[#ea580c] bg-clip-text text-transparent">
              successful.
            </span>
          </h1>

          <p className="mt-4 text-[16.5px] leading-[1.68] text-[#46506b] sm:text-[17.5px]">
            Thank you for purchasing <strong>{EBOOK_CONFIG.title}</strong>. Your digital copy is ready to download immediately below.
          </p>

          {paymentId && (
            <p className="mt-4 inline-flex items-center gap-2 border-y border-[#0b1640]/10 px-4 py-2 text-[13px] font-medium text-[#46506b]">
              <span>Payment reference:</span>
              <span className="font-mono font-semibold text-[#0b1640] tabular-nums">
                {paymentId}
              </span>
            </p>
          )}
        </motion.div>

        {/* Main Download Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 rounded-2xl border border-[#0b1640]/[0.09] bg-white p-6 shadow-[0_26px_64px_-34px_rgba(11,22,64,0.28)] sm:p-10"
        >
          <div className="grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-10">
            {/* Book cover visual */}
            <div className="relative mx-auto flex w-[160px] items-center justify-center sm:w-[190px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 h-6 w-[130px] rounded-full bg-[#0b1640]/20 blur-lg"
              />
              <Image
                src={BOOK_MOCKUP_SRC}
                alt="AI & Automation Mastery 2027 eBook cover"
                width={761}
                height={1417}
                priority
                referrerPolicy="no-referrer"
                className="relative z-10 h-auto w-full select-none object-contain drop-shadow-[0_20px_30px_rgba(11,22,64,0.22)]"
              />
            </div>

            {/* Download details & actions */}
            <div className="flex flex-col">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-semibold tracking-[0.1em] text-[#46506b] uppercase">
                <span className="text-[#0d47c8]">Digital Edition · 2027</span>
                <span aria-hidden="true" className="text-[#0b1640]/25">
                  ·
                </span>
                <span className="tabular-nums">{EBOOK_CONFIG.pdfPageCount} pages</span>
                <span aria-hidden="true" className="text-[#0b1640]/25">
                  ·
                </span>
                <span className="tabular-nums">PDF · {EBOOK_CONFIG.pdfFileSize}</span>
              </div>

              <h2 className="mt-3 font-display text-[clamp(1.65rem,2.8vw,2.15rem)] leading-[1.15] font-bold tracking-[-0.025em] text-[#0b1640]">
                {EBOOK_CONFIG.title}
              </h2>

              <p className="mt-2.5 max-w-[54ch] text-[15px] leading-[1.65] text-[#46506b]">
                The Complete Practical Guide to AI Tools, Productivity, AI Agents &amp; Business Automation — First edition, 31 chapters and Appendices A–I.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={EBOOK_CONFIG.pdfUrl}
                  download={EBOOK_CONFIG.pdfFileName}
                  onClick={() => setDownloaded(true)}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#ea580c] to-[#d9480f] px-7 py-3.5 text-[15.5px] font-semibold text-white shadow-[0_14px_28px_-14px_rgba(234,88,12,0.55)] transition-all duration-150 hover:from-[#c2410c] hover:to-[#b4390a] active:scale-[0.99] whitespace-nowrap shrink-0"
                >
                  <Download className="h-4.5 w-4.5" strokeWidth={2.2} aria-hidden="true" />
                  <span>Download eBook (PDF)</span>
                </a>

                <a
                  href={EBOOK_CONFIG.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-[#0b1640]/15 bg-[#f6f8fc] px-6 py-3.5 text-[15px] font-semibold text-[#0b1640] transition-colors duration-150 hover:border-[#0d47c8] hover:text-[#0d47c8] whitespace-nowrap shrink-0"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Read in browser</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                </a>
              </div>

              {downloaded && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-4 flex items-center gap-2.5 rounded-xl border border-[#0d47c8]/25 bg-[#eef3fc] px-4 py-3 text-[13.5px] font-medium text-[#0b1640]"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#0d47c8]" strokeWidth={2.5} aria-hidden="true" />
                  <span>
                    Download started. Save the PDF to your device for anytime offline reading.
                  </span>
                </div>
              )}

              {/* Quick helpful metadata row */}
              <div className="mt-7 grid gap-4 border-t border-[#0b1640]/[0.08] pt-6 text-[13px] text-[#46506b] sm:grid-cols-3">
                <div className="flex items-start gap-2.5">
                  <HardDriveDownload
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0d47c8]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="block font-semibold text-[#0b1640]">Offline access</strong>
                    Keep the file permanently
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Smartphone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0d47c8]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="block font-semibold text-[#0b1640]">Any device</strong>
                    Phone, tablet or computer
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <FileText
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0d47c8]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="block font-semibold text-[#0b1640]">Standard PDF</strong>
                    Works with any PDF reader
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* What's inside recap pulled from the actual attached PDF */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 rounded-2xl bg-[linear-gradient(125deg,#081236_0%,#0d2163_62%,#1a1f52_100%)] p-7 text-white sm:p-9"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11.5px] font-semibold tracking-[0.14em] text-[#fb923c] uppercase">
                Inside your copy
              </p>
              <h3 className="mt-1.5 font-display text-[1.45rem] font-bold tracking-[-0.02em]">
                9 parts. 31 chapters. Ready to apply.
              </h3>
            </div>
            <span className="text-[13px] font-medium text-white/65 tabular-nums">
              214 pages · First edition
            </span>
          </div>

          <div className="mt-6 grid gap-x-8 gap-y-4 border-t border-white/12 pt-6 sm:grid-cols-2 lg:grid-cols-3">
            {INCLUDED_PARTS.map((item) => (
              <div key={item.num} className="leading-snug">
                <span className="block text-[11.5px] font-semibold tracking-[0.08em] text-[#fb923c] uppercase tabular-nums">
                  {item.num}
                </span>
                <p className="mt-1 text-[14px] text-white/85">{item.title}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Return & support note */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#0b1640]/10 pt-8 text-center sm:flex-row sm:text-left">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 text-[14.5px] font-semibold text-[#0b1640] transition-colors hover:text-[#0d47c8]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to ThinkEbooks home</span>
          </Link>

          <p className="text-[13px] text-[#646f8a]">
            Bookmark this page so you can re-download your PDF anytime.
          </p>
        </div>
      </section>
    </div>
  );
}
