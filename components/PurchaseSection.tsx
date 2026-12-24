'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Check,
  CreditCard,
  ExternalLink,
  Info,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { EBOOK_CONFIG, RAZORPAY_CHECKOUT_SCRIPT_URL } from '@/lib/config';
import { BookCoverThumb } from './BookMockup';

interface RazorpayResponse {
  razorpay_payment_id: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  theme: { color: string };
  handler: (response: RazorpayResponse) => void;
  modal?: { ondismiss?: () => void };
}

interface RazorpayInstance {
  open: () => void;
  on: (event: string, handler: (response: { error?: { description?: string } }) => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

type CheckoutStatus = {
  tone: 'neutral' | 'success' | 'info' | 'error';
  message: string;
};

export function PurchaseSection() {
  const router = useRouter();
  const [status, setStatus] = useState<CheckoutStatus | null>(null);
  const [isOpening, setIsOpening] = useState(false);

  const hasPaymentLink = EBOOK_CONFIG.paymentLinkUrl.trim().length > 0;
  const hasKeyId = EBOOK_CONFIG.razorpayKeyId.trim().length > 0;

  const handleBuyClick = () => {
    setIsOpening(true);
    setStatus(null);

    if (hasPaymentLink) {
      try {
        const parsed = new URL(EBOOK_CONFIG.paymentLinkUrl);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
          const anchor = document.createElement('a');
          anchor.href = parsed.toString();
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';
          document.body.appendChild(anchor);
          anchor.click();
          document.body.removeChild(anchor);
          setStatus({
            tone: 'info',
            message: 'Opening secure Razorpay payment page in a new tab.',
          });
          setIsOpening(false);
          return;
        }
      } catch {
        setStatus({
          tone: 'error',
          message: 'Configured Razorpay payment URL is invalid. Please double-check it.',
        });
        setIsOpening(false);
        return;
      }
    }

    if (hasKeyId) {
      if (typeof window !== 'undefined' && typeof window.Razorpay === 'function') {
        try {
          const rzp = new window.Razorpay({
            key: EBOOK_CONFIG.razorpayKeyId,
            amount: EBOOK_CONFIG.pricePaise,
            currency: EBOOK_CONFIG.currency,
            name: EBOOK_CONFIG.brand,
            description: `${EBOOK_CONFIG.title} (Digital eBook)`,
            theme: { color: '#0d47c8' },
            handler: (response: RazorpayResponse) => {
              setStatus({
                tone: 'success',
                message: `Payment received (Ref: ${response.razorpay_payment_id}). Redirecting to your download page...`,
              });
              setIsOpening(false);
              router.push(
                `${EBOOK_CONFIG.thankYouPath}?razorpay_payment_id=${encodeURIComponent(
                  response.razorpay_payment_id
                )}`
              );
            },
            modal: {
              ondismiss: () => {
                setStatus({
                  tone: 'neutral',
                  message: 'Checkout closed before payment was completed.',
                });
                setIsOpening(false);
              },
            },
          });

          rzp.on('payment.failed', (resp) => {
            setStatus({
              tone: 'error',
              message: resp.error?.description || 'Payment failed. Please try again.',
            });
            setIsOpening(false);
          });

          rzp.open();
          return;
        } catch {
          setStatus({
            tone: 'error',
            message: 'Unable to open Razorpay checkout right now. Please try again.',
          });
          setIsOpening(false);
          return;
        }
      }

      setStatus({
        tone: 'error',
        message: 'Razorpay checkout script is still loading. Please try again in a moment.',
      });
      setIsOpening(false);
      return;
    }

    setStatus({
      tone: 'info',
      message: `Razorpay checkout script (${RAZORPAY_CHECKOUT_SCRIPT_URL}) is connected, but no specific payment link URL was found in the attached HTML. Add your Razorpay Payment Link URL (rzp.io / pages.razorpay.com) or Key ID via NEXT_PUBLIC_RAZORPAY_PAYMENT_URL to enable live payments.`,
    });
    setIsOpening(false);
  };

  return (
    <section
      id="buy"
      className="scroll-mt-16 border-b border-[#0b1640]/[0.08] bg-[#f6f8fc] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-3 text-[12px] font-semibold tracking-[0.14em] text-[#c2410c] uppercase">
            Your next step starts here
          </p>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#0b1640] [text-wrap:balance]">
            Get the guide.
            <br />
            <span className="text-[#0d47c8]">Keep moving forward.</span>
          </h2>
          <p className="mt-5 max-w-[46ch] text-[16px] leading-[1.68] text-[#46506b]">
            One small purchase. A useful resource to explore AI tools and automation at your own pace.
          </p>

          <div className="mt-7 inline-flex items-center gap-2.5 text-[14px] font-medium text-[#0b1640]">
            <ShieldCheck className="h-5 w-5 text-[#0d47c8]" strokeWidth={2} aria-hidden="true" />
            <span>Secure checkout powered by Razorpay</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-[#0b1640]/[0.09] bg-white p-6 shadow-[0_24px_60px_-34px_rgba(11,22,64,0.28)] sm:p-8"
        >
          <div className="flex items-center justify-between gap-4 border-b border-[#0b1640]/[0.08] pb-4 text-[12px]">
            <span className="font-semibold tracking-[0.12em] text-[#46506b] uppercase">
              Digital edition · 2027
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#0d47c8]">
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
              Instant access
            </span>
          </div>

          <div className="mt-6 flex items-center gap-5">
            <BookCoverThumb />
            <div>
              <h3 className="font-display text-[1.35rem] leading-[1.18] font-bold tracking-[-0.02em] text-[#0b1640]">
                AI &amp; Automation
                <br />
                Mastery 2027
              </h3>
              <p className="mt-1.5 text-[13.5px] text-[#46506b]">
                ThinkEbooks · Practical guide
              </p>
            </div>
          </div>

          <div className="mt-7 flex items-end justify-between gap-4 border-t border-[#0b1640]/[0.08] pt-6">
            <div>
              <small className="block text-[12.5px] font-medium text-[#46506b]">
                One-time price
              </small>
              <div className="font-display mt-0.5 text-[2.4rem] leading-none font-extrabold tracking-[-0.035em] text-[#0b1640] tabular-nums">
                ₹{EBOOK_CONFIG.priceInr}
                <span className="text-[1.25rem] font-semibold text-[#646f8a]">.00</span>
              </div>
            </div>
            <span className="text-[13px] font-medium text-[#46506b]">
              No recurring fees
            </span>
          </div>

          {hasPaymentLink ? (
            <a
              id="buy-button"
              href={EBOOK_CONFIG.paymentLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ea580c] to-[#d9480f] px-6 py-3.5 text-[15.5px] font-semibold text-white shadow-[0_14px_28px_-14px_rgba(234,88,12,0.55)] transition-all duration-150 hover:from-[#c2410c] hover:to-[#b4390a] active:scale-[0.99]"
            >
              <span>Buy eBook for ₹{EBOOK_CONFIG.priceInr}</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <button
              id="buy-button"
              type="button"
              disabled={isOpening}
              onClick={handleBuyClick}
              className="mt-6 flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ea580c] to-[#d9480f] px-6 py-3.5 text-[15.5px] font-semibold text-white shadow-[0_14px_28px_-14px_rgba(234,88,12,0.55)] transition-all duration-150 hover:from-[#c2410c] hover:to-[#b4390a] active:scale-[0.99] disabled:opacity-70"
            >
              <span>Buy eBook for ₹{EBOOK_CONFIG.priceInr}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          <p className="mt-4 flex items-center justify-center gap-2 text-[12.5px] font-medium text-[#46506b]">
            <CreditCard className="h-4 w-4 text-[#646f8a]" aria-hidden="true" />
            <span>UPI · Cards · Netbanking · Wallets</span>
          </p>

          <p className="mt-3 text-center text-[12px] leading-relaxed text-[#646f8a]">
            Complete your secure payment on Razorpay for instant access to your PDF copy.
          </p>

          {status && (
            <div
              id="checkout-message"
              role="status"
              aria-live="polite"
              className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-[13px] leading-relaxed ${
                status.tone === 'success'
                  ? 'border-[#0d47c8]/30 bg-[#eef3fc] text-[#0b1640]'
                  : status.tone === 'error'
                    ? 'border-red-300 bg-red-50 text-red-900'
                    : 'border-[#0b1640]/12 bg-[#f6f8fc] text-[#283354]'
              }`}
            >
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0d47c8]" aria-hidden="true" />
              <span>{status.message}</span>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
