'use client';

import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EBOOK_CONFIG } from '@/lib/config';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { href: '#inside', label: 'What’s inside' },
  { href: '#benefits', label: 'Why this guide' },
  { href: '#faq', label: 'FAQs' },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="w-full bg-[#0b1640] px-4 py-2 text-center text-[12.5px] font-medium tracking-[0.01em] text-[#e8eefb]">
        A practical guide for building smarter workflows in 2027{' '}
        <span className="mx-1.5 text-[#fb923c]" aria-hidden="true">
          ·
        </span>{' '}
        Instant digital access
      </div>

      <header className="sticky top-0 z-40 border-b border-[#0b1640]/[0.08] bg-[#f6f8fc]/90 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1180px] items-center justify-between gap-8 px-5 sm:px-8">
          <a
            href="#"
            aria-label="ThinkEbooks home"
            className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d47c8]"
          >
            <BrandMark />
          </a>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[14px] font-medium text-[#46506b] transition-colors duration-150 hover:text-[#0b1640] whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#buy"
              className="hidden items-center gap-1.5 rounded-lg bg-[#0b1640] px-4 py-2.5 text-[13.5px] font-semibold text-white transition-all duration-150 hover:bg-[#ea580c] active:scale-[0.98] whitespace-nowrap shrink-0 sm:inline-flex"
            >
              Get the eBook
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#0b1640]/12 bg-white text-[#0b1640] transition-colors hover:bg-[#0b1640]/5 md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Mobile navigation"
              className="border-t border-[#0b1640]/[0.08] bg-[#f6f8fc] px-5 py-4 md:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg px-3 py-3 text-[15px] font-medium text-[#0b1640] transition-colors hover:bg-[#0b1640]/5"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#buy"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#ea580c] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#c2410c]"
                >
                  Get the eBook · ₹{EBOOK_CONFIG.priceInr}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
