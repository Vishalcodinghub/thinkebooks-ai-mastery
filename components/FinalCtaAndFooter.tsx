import Link from 'next/link';
import { BrandMark } from './BrandMark';

export function FinalCtaAndFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#07060c]">
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-[260px]">
            <Link href="/" className="inline-flex items-center">
              <BrandMark />
            </Link>
            <p className="mt-3 text-[13.5px] leading-[1.6] text-[#8b859e]">
              Practical AI & automation guides worth keeping.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 sm:gap-14">
            <div>
              <h2 className="text-[12.5px] font-semibold text-white">Discover</h2>
              <ul className="mt-3 space-y-2.5 text-[13px] text-[#9c96b0]">
                <li>
                  <Link href="/#categories" className="transition-colors hover:text-[#b9a5ff]">
                    Categories
                  </Link>
                </li>
                <li>
                  <Link href="/#bestsellers" className="transition-colors hover:text-[#b9a5ff]">
                    Bestsellers
                  </Link>
                </li>
                <li>
                  <Link href="/ebooks" className="transition-colors hover:text-[#b9a5ff]">
                    All eBooks
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-[12.5px] font-semibold text-white">Account</h2>
              <ul className="mt-3 space-y-2.5 text-[13px] text-[#9c96b0]">
                <li>
                  <Link href="/library" className="transition-colors hover:text-[#b9a5ff]">
                    My library
                  </Link>
                </li>
                <li>
                  <Link href="/wishlist" className="transition-colors hover:text-[#b9a5ff]">
                    Wishlist
                  </Link>
                </li>
                <li>
                  <Link href="/cart" className="transition-colors hover:text-[#b9a5ff]">
                    Shopping cart
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-[12.5px] font-semibold text-white">Support</h2>
              <ul className="mt-3 space-y-2.5 text-[13px] text-[#9c96b0]">
                <li>
                  <Link href="/#faq" className="transition-colors hover:text-[#b9a5ff]">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/checkout" className="transition-colors hover:text-[#b9a5ff]">
                    Checkout
                  </Link>
                </li>
                <li className="text-[#8b859e]">Instant PDF</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-6 text-[12px] text-[#7d7794] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} ThinkEbooks. All rights reserved.</p>
          <p>Digital PDF books · Secure Razorpay payments</p>
        </div>
      </div>
    </footer>
  );
}
