'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  HardDriveDownload,
  Info,
  Smartphone,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { EbookProduct } from '@/lib/ebooks';
import { EbookCover } from './EbookCover';

interface ThankYouViewProps {
  ebook: EbookProduct;
  otherBooks: EbookProduct[];
}

export function ThankYouView({ ebook, otherBooks }: ThankYouViewProps) {
  const searchParams = useSearchParams();
  const [downloaded, setDownloaded] = useState(false);

  const paymentId =
    searchParams.get('razorpay_payment_id') ||
    searchParams.get('payment_id') ||
    searchParams.get('ref') ||
    '';

  return (
    <div className="relative overflow-hidden bg-[#09080f] text-[#f5f3ff]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_55%_at_50%_10%,rgba(128,96,225,0.22)_0%,rgba(9,8,15,0)_74%)]"
      />

      <section className="relative z-10 mx-auto max-w-[1040px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-[660px] text-center"
        >
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#b9a5ff]/35 bg-[#b9a5ff]/15 text-[#b9a5ff]">
            <CheckCircle2 className="h-8 w-8" strokeWidth={2} aria-hidden="true" />
          </div>

          <p className="mb-3 text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
            Order confirmed · ThinkEbooks
          </p>

          <h1 className="font-display text-[clamp(2.3rem,4.6vw,3.5rem)] leading-[1.06] font-extrabold tracking-[-0.035em] text-white">
            Payment{' '}
            <span className="font-serif-accent font-medium italic text-[#b9a5ff]">
              successful.
            </span>
          </h1>

          <p className="mt-4 text-[16px] leading-[1.68] text-[#a5a0b8] sm:text-[17px]">
            Thank you for purchasing <strong className="text-white">{ebook.title}</strong>. Your digital PDF copy is ready to download immediately below.
          </p>

          {paymentId && (
            <p className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#12101c] px-4 py-2 text-[13px] font-medium text-[#b5afc7]">
              <span>Payment reference:</span>
              <span className="font-mono font-semibold text-white tabular-nums">
                {paymentId}
              </span>
            </p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 rounded-2xl border border-white/[0.1] bg-[#12101c] p-6 sm:p-10"
        >
          <div className="grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-10">
            <div className="mx-auto flex items-center justify-center rounded-2xl bg-[radial-gradient(ellipse_at_50%_40%,rgba(128,96,225,0.2)_0%,rgba(14,12,22,0.9)_75%)] p-5">
              <EbookCover
                ebook={ebook}
                priority
                size="card"
                className="h-[240px] w-auto sm:h-[260px]"
              />
            </div>

            <div className="flex flex-col">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] font-semibold tracking-[0.12em] text-[#9c96b0] uppercase">
                <span className="text-[#b9a5ff]">{ebook.edition}</span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="tabular-nums">{ebook.pdfPageCount} pages</span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="tabular-nums">PDF · {ebook.pdfFileSize}</span>
              </div>

              <h2 className="mt-3 font-display text-[clamp(1.65rem,2.8vw,2.15rem)] leading-[1.15] font-bold tracking-[-0.025em] text-white">
                {ebook.title}
              </h2>

              <p className="mt-2.5 max-w-[54ch] text-[15px] leading-[1.65] text-[#a5a0b8]">
                {ebook.subtitle}
              </p>

              {ebook.editionNotice && (
                <p className="mt-3 flex items-start gap-2 rounded-xl border border-[#b9a5ff]/25 bg-[#b9a5ff]/[0.07] px-3.5 py-2.5 text-[13px] text-[#e0d8fb]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#b9a5ff]" aria-hidden="true" />
                  <span>{ebook.editionNotice}</span>
                </p>
              )}

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={ebook.pdfUrl}
                  download={ebook.pdfFileName}
                  onClick={() => setDownloaded(true)}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-[#b9a5ff] px-7 py-3 text-[15px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cbbaff] whitespace-nowrap shrink-0"
                >
                  <Download className="h-4.5 w-4.5" strokeWidth={2.2} aria-hidden="true" />
                  <span>Download eBook (PDF)</span>
                </a>

                <a
                  href={ebook.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-white/[0.14] bg-[#0b0913] px-6 py-3 text-[14.5px] font-semibold text-white transition-colors hover:border-[#b9a5ff]/50 hover:text-[#cbbaff] whitespace-nowrap shrink-0"
                >
                  <BookOpen className="h-4 w-4 text-[#b9a5ff]" aria-hidden="true" />
                  <span>Read in browser</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                </a>
              </div>

              {downloaded && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-4 flex items-center gap-2.5 rounded-xl border border-[#b9a5ff]/30 bg-[#b9a5ff]/10 px-4 py-3 text-[13.5px] font-medium text-[#ece6ff]"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#b9a5ff]" strokeWidth={2.5} aria-hidden="true" />
                  <span>
                    Download started. Save the PDF to your device for anytime offline reading.
                  </span>
                </div>
              )}

              <div className="mt-7 grid gap-4 border-t border-white/[0.08] pt-6 text-[13px] text-[#9c96b0] sm:grid-cols-3">
                <div className="flex items-start gap-2.5">
                  <HardDriveDownload
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#b9a5ff]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="block font-semibold text-white">Offline access</strong>
                    Keep the file permanently
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Smartphone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#b9a5ff]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="block font-semibold text-white">Any device</strong>
                    Phone, tablet or computer
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <FileText
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#b9a5ff]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="block font-semibold text-white">Standard PDF</strong>
                    Works with any PDF reader
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Inside your copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 rounded-2xl border border-[#b9a5ff]/20 bg-[linear-gradient(125deg,#18132a_0%,#110f1d_62%,#1c1632_100%)] p-7 sm:p-9"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
                Inside your copy
              </p>
              <h3 className="mt-1.5 font-display text-[1.4rem] font-bold tracking-[-0.02em] text-white">
                {ebook.partsHeading}
              </h3>
            </div>
            <span className="text-[12.5px] font-medium text-[#9c96b0] tabular-nums">
              {ebook.pdfPageCount} pages · {ebook.edition}
            </span>
          </div>

          <div className="mt-6 grid gap-x-8 gap-y-4 border-t border-white/[0.1] pt-6 sm:grid-cols-2 lg:grid-cols-3">
            {ebook.parts.map((item) => (
              <div key={item.num} className="leading-snug">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold tracking-[0.1em] text-[#b9a5ff] uppercase tabular-nums">
                    {item.num}
                  </span>
                  {item.pages && (
                    <span className="text-[11px] text-[#8b859e] tabular-nums">{item.pages}</span>
                  )}
                </div>
                <p className="mt-1 text-[14px] text-[#d8d3e8]">{item.title}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {otherBooks.length > 0 && (
          <div className="mt-12">
            <p className="mb-4 text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
              Explore more from ThinkEbooks
            </p>
            <div className="grid gap-5 sm:grid-cols-2">
              {otherBooks.map((other) => (
                <Link
                  key={other.slug}
                  href={`/ebooks/${other.slug}`}
                  className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#110f1a] p-4 transition-colors hover:border-[#b9a5ff]/40"
                >
                  <EbookCover ebook={other} size="thumb" />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-display text-[1rem] font-bold text-white group-hover:text-[#cbbaff]">
                      {other.title}
                    </h4>
                    <p className="mt-0.5 text-[13px] text-[#8b859e] tabular-nums">
                      {other.pdfPageCount} pages · ₹{other.priceInr}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1 text-[13px] font-semibold text-[#b9a5ff]">
                      View guide
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-center sm:flex-row sm:text-left">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-semibold text-white transition-colors hover:text-[#b9a5ff]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to ThinkEbooks home</span>
          </Link>
          <p className="text-[13px] text-[#8b859e]">
            Bookmark this page so you can re-download your PDF anytime.
          </p>
        </div>
      </section>
    </div>
  );
}
