'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Asterisk } from 'lucide-react';

const BOOK_MOCKUP_SRC = '/assets/ebook-mockup-transparent.png';

export function BookMockup() {
  return (
    <div className="relative mx-auto flex w-full max-w-[490px] items-center justify-center py-6 sm:py-10">
      {/* Dual-tone ambient glow matching the book cover's royal blue & burnt orange */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-2 top-1/2 h-[300px] w-[300px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(13,71,200,0.22)_0%,rgba(246,248,252,0)_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 top-1/3 h-[280px] w-[280px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(234,88,12,0.22)_0%,rgba(246,248,252,0)_72%)] blur-2xl"
      />

      {/* Subtle architectural orbit rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-[#0b1640]/[0.07] sm:h-[420px] sm:w-[420px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[265px] w-[265px] rounded-full border border-dashed border-[#ea580c]/25 sm:h-[330px] sm:w-[330px]"
      />

      {/* Grounded soft ambient shadow beneath transparent book cutout */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-1/2 h-8 w-[200px] -translate-x-1/2 rounded-full bg-[#0b1640]/22 blur-xl sm:bottom-8 sm:w-[240px]"
      />

      {/* Transparent 3D book mockup */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -6 }}
        className="relative z-10 w-[235px] sm:w-[272px] lg:w-[292px] transition-transform duration-300"
      >
        <Image
          src={BOOK_MOCKUP_SRC}
          alt="AI & Automation Mastery 2027 eBook 3D cover and spine"
          width={761}
          height={1417}
          priority
          referrerPolicy="no-referrer"
          className="h-auto w-full select-none object-contain drop-shadow-[0_24px_34px_rgba(11,22,64,0.22)]"
        />
      </motion.div>

      {/* Floating editorial note — Top right */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-6 right-0 z-20 hidden items-center gap-3 rounded-xl border border-[#0b1640]/[0.08] bg-white/95 px-4 py-3 shadow-[0_14px_30px_-16px_rgba(11,22,64,0.24)] backdrop-blur-sm sm:flex"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#ea580c]/12 text-[#ea580c]">
          <Asterisk className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
        </span>
        <span className="leading-tight">
          <strong className="block text-[13px] font-semibold text-[#0b1640]">
            Learn by doing
          </strong>
          <small className="block text-[11.5px] text-[#46506b]">
            Practical, useful ideas
          </small>
        </span>
      </motion.div>

      {/* Floating editorial note — Bottom left */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-5 left-0 z-20 hidden items-center gap-3 rounded-xl border border-[#0b1640]/[0.08] bg-white/95 px-4 py-3 shadow-[0_14px_30px_-16px_rgba(11,22,64,0.24)] backdrop-blur-sm sm:flex"
      >
        <span className="flex h-8 shrink-0 items-center justify-center rounded-lg bg-[#0b1640] px-2 font-display text-[11px] font-bold text-[#fb923c] tabular-nums">
          2027
        </span>
        <span className="leading-tight">
          <strong className="block text-[13px] font-semibold text-[#0b1640]">
            Your AI toolkit
          </strong>
          <small className="block text-[11.5px] text-[#46506b]">
            Tools · Agents · Automation
          </small>
        </span>
      </motion.div>
    </div>
  );
}

export function BookCoverThumb() {
  return (
    <div className="relative flex h-[126px] w-[76px] shrink-0 items-center justify-center">
      <Image
        src={BOOK_MOCKUP_SRC}
        alt="AI & Automation Mastery 2027 front cover"
        width={190}
        height={354}
        referrerPolicy="no-referrer"
        className="h-full w-full select-none object-contain drop-shadow-[0_10px_18px_rgba(11,22,64,0.22)]"
      />
    </div>
  );
}
