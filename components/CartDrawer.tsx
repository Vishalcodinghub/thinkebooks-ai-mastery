'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowUpRight,
  ExternalLink,
  Info,
  Loader2,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  EBOOKS,
  NEW_YEAR_BUNDLE_OFFER,
  RAZORPAY_CHECKOUT_SCRIPT_URL,
} from '@/lib/ebooks';
import { useCart } from './CartProvider';
import { EbookCover } from './EbookCover';

interface RazorpayHandlerResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  theme: { color: string };
  handler: (response: RazorpayHandlerResponse) => void;
  modal?: { ondismiss?: () => void };
}

interface RazorpayInstance {
  open: () => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);

  return new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${RAZORPAY_CHECKOUT_SCRIPT_URL}"]`
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(Boolean(window.Razorpay)));
      existing.addEventListener('error', () => resolve(false));
      return;
    }

    const script = document.createElement('script');
    script.src = RAZORPAY_CHECKOUT_SCRIPT_URL;
    script.async = true;
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function isSafeHttpsUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function CartDrawer() {
  const router = useRouter();
  const {
    items,
    slugs,
    itemCount,
    subtotalInr,
    discountInr,
    totalInr,
    isBundleApplied,
    remainingForBundleCount,
    isOpen,
    closeCart,
    addItem,
    addBundle,
    removeItem,
    clearCart,
  } = useCart();

  const cartKey = slugs.join(',');
  const [checkingOut, setCheckingOut] = useState(false);
  const [errorState, setErrorState] = useState<{ key: string; message: string } | null>(null);
  const [fallbackKey, setFallbackKey] = useState<string | null>(null);

  const errorMessage = errorState?.key === cartKey ? errorState.message : '';
  const needsKeysFallback = fallbackKey === cartKey;

  const recommendedBooks = EBOOKS.filter((book) => !slugs.includes(book.slug));

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeCart]);

  const handleCheckout = async () => {
    if (items.length === 0 || checkingOut) return;

    setCheckingOut(true);
    setErrorState(null);
    setFallbackKey(null);

    try {
      const response = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slugs }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data?.reason === 'missing_keys') {
          setFallbackKey(cartKey);
          return;
        }
        setErrorState({
          key: cartKey,
          message:
            typeof data?.error === 'string'
              ? data.error
              : 'Unable to start Razorpay checkout right now. Please try again.',
        });
        return;
      }

      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded || !window.Razorpay) {
        setErrorState({
          key: cartKey,
          message:
            'Could not load Razorpay checkout. Please check your connection and try again.',
        });
        return;
      }

      const extraCount = Math.max(0, items.length - NEW_YEAR_BUNDLE_OFFER.bookCount);
      const description = isBundleApplied
        ? extraCount > 0
          ? `${NEW_YEAR_BUNDLE_OFFER.label} — 4 AI eBooks + ${extraCount} extra guide${extraCount === 1 ? '' : 's'}`
          : `${NEW_YEAR_BUNDLE_OFFER.label} — ${NEW_YEAR_BUNDLE_OFFER.title} (₹${NEW_YEAR_BUNDLE_OFFER.priceInr})`
        : items.length === 1
          ? items[0].title
          : `${items.length} ThinkEbooks PDF Guides`;

      const checkout = new window.Razorpay({
        key: data.keyId,
        amount: data.amountPaise,
        currency: data.currency,
        name: 'ThinkEbooks',
        description,
        order_id: data.orderId,
        theme: { color: '#b9a5ff' },
        handler: async (paymentResponse: RazorpayHandlerResponse) => {
          try {
            const verifyRes = await fetch('/api/razorpay/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                ...paymentResponse,
                slugs,
              }),
            });

            const verifyData = await verifyRes.json();

            if (!verifyRes.ok || !verifyData?.verified || !verifyData?.redirectUrl) {
              setErrorState({
                key: cartKey,
                message:
                  'Payment received, but verification failed. Please save your payment ID and contact support.',
              });
              setCheckingOut(false);
              return;
            }

            clearCart();
            closeCart();
            router.push(verifyData.redirectUrl);
          } catch {
            setErrorState({
              key: cartKey,
              message:
                'Payment could not be verified automatically. Please save your payment ID and contact support.',
            });
            setCheckingOut(false);
          }
        },
        modal: {
          ondismiss: () => setCheckingOut(false),
        },
      });

      checkout.open();
    } catch {
      setErrorState({
        key: cartKey,
        message: 'Network error while starting checkout. Please try again.',
      });
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-[#05040a]/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your eBook cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[440px] flex-col border-l border-white/[0.1] bg-[#0e0c16] text-[#f5f3ff] shadow-[0_24px_70px_-12px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#12101c] px-5 py-4 sm:px-6">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#b9a5ff]" aria-hidden="true" />
                <h2 className="font-display text-[1.1rem] font-bold text-white">Your Cart</h2>
                <span className="text-[13px] font-semibold text-[#8b859e] tabular-nums">
                  ({itemCount})
                </span>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#9c96b0] transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#b9a5ff]/25 bg-[#b9a5ff]/10 text-[#b9a5ff]">
                    <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-[1.15rem] font-bold text-white">
                    Your cart is empty
                  </h3>
                  <p className="mt-1.5 max-w-[30ch] text-[14px] leading-[1.6] text-[#9c96b0]">
                    Add one or more practical AI guides to buy them together or check out individually.
                  </p>
                  <Link
                    href="/#bestsellers"
                    onClick={closeCart}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#b9a5ff] px-5 py-2.5 text-[14px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cbbaff]"
                  >
                    <span>Browse eBooks</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-5">
                  {isBundleApplied ? (
                    <div className="rounded-2xl border border-amber-300/40 bg-[linear-gradient(125deg,rgba(48,33,10,0.75)_0%,rgba(28,19,44,0.9)_100%)] p-3.5">
                      <div className="flex items-start gap-2.5">
                        <Sparkles
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-display text-[11px] font-extrabold tracking-[0.12em] text-amber-300 uppercase">
                            {NEW_YEAR_BUNDLE_OFFER.label} Applied
                          </p>
                          <p className="mt-0.5 text-[13px] text-[#f5eedc]">
                            All {NEW_YEAR_BUNDLE_OFFER.bookCount} AI eBooks unlocked for{' '}
                            <strong className="text-amber-300 tabular-nums">
                              ₹{NEW_YEAR_BUNDLE_OFFER.priceInr}
                            </strong>
                            {items.length > NEW_YEAR_BUNDLE_OFFER.bookCount
                              ? ` (+ ${items.length - NEW_YEAR_BUNDLE_OFFER.bookCount} extra guide${items.length - NEW_YEAR_BUNDLE_OFFER.bookCount === 1 ? '' : 's'})`
                              : ''}{' '}
                            — you save{' '}
                            <strong className="text-emerald-300 tabular-nums">
                              ₹{discountInr}
                            </strong>{' '}
                            ({NEW_YEAR_BUNDLE_OFFER.savingsPercent}% OFF).
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-amber-300/35 bg-[linear-gradient(125deg,rgba(42,29,10,0.65)_0%,rgba(24,18,38,0.9)_100%)] p-3.5">
                      <p className="flex items-center gap-1.5 font-display text-[11px] font-bold tracking-[0.12em] text-amber-300 uppercase">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{NEW_YEAR_BUNDLE_OFFER.label}</span>
                      </p>
                      <p className="mt-1 text-[13px] leading-snug text-[#f5eedc]">
                        Add {remainingForBundleCount} more AI{' '}
                        {remainingForBundleCount === 1 ? 'eBook' : 'eBooks'} to get all{' '}
                        {NEW_YEAR_BUNDLE_OFFER.bookCount} AI guides for just{' '}
                        <strong className="text-amber-300 tabular-nums">
                          ₹{NEW_YEAR_BUNDLE_OFFER.priceInr}
                        </strong>{' '}
                        <span className="text-white/45 line-through tabular-nums">
                          ₹{NEW_YEAR_BUNDLE_OFFER.regularTotalInr}
                        </span>
                      </p>
                      <button
                        type="button"
                        onClick={() => addBundle(true)}
                        className="mt-2.5 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-amber-300 px-3 py-2 text-[12.5px] font-bold text-[#181105] transition-colors hover:bg-amber-200 tabular-nums"
                      >
                        <span>
                          Upgrade to Set of {NEW_YEAR_BUNDLE_OFFER.bookCount} — ₹
                          {NEW_YEAR_BUNDLE_OFFER.priceInr}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  <ul className="space-y-3">
                    {items.map((book) => (
                      <li
                        key={book.slug}
                        className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#14111f] p-3.5"
                      >
                        <Link
                          href={`/ebooks/${book.slug}`}
                          onClick={closeCart}
                          className="shrink-0"
                        >
                          <EbookCover ebook={book} size="thumb" />
                        </Link>
                        <div className="min-w-0 flex-1">
                          <Link
                            href={`/ebooks/${book.slug}`}
                            onClick={closeCart}
                            className="line-clamp-2 font-display text-[0.98rem] leading-snug font-bold text-white hover:text-[#b9a5ff]"
                          >
                            {book.title}
                          </Link>
                          <p className="mt-1 text-[12px] text-[#8b859e] tabular-nums">
                            {book.pdfPageCount} pages · {book.pdfFileSize} PDF
                          </p>
                          <div className="mt-2.5 flex items-center justify-between gap-2">
                            <span className="font-display text-[1.08rem] font-extrabold text-white tabular-nums">
                              ₹{book.priceInr}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeItem(book.slug)}
                              aria-label={`Remove ${book.title}`}
                              className="inline-flex cursor-pointer items-center gap-1 text-[12.5px] font-medium text-[#9c96b0] transition-colors hover:text-[#ffb4ab]"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {recommendedBooks.length > 0 && (
                    <div className="border-t border-white/[0.08] pt-5">
                      <p className="mb-3 text-[11px] font-semibold tracking-[0.14em] text-[#b9a5ff] uppercase">
                        Add another guide
                      </p>
                      <div className="space-y-2.5">
                        {recommendedBooks.map((book) => (
                          <div
                            key={book.slug}
                            className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-white/[0.14] bg-[#12101c] px-3.5 py-2.5"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-[13.5px] font-semibold text-white">
                                {book.title}
                              </p>
                              <p className="text-[12px] text-[#8b859e] tabular-nums">
                                {book.pdfPageCount} pages · ₹{book.priceInr}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => addItem(book.slug, true)}
                              className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[#b9a5ff]/35 bg-[#b9a5ff]/10 px-3 py-1.5 text-[12.5px] font-semibold text-[#cbbaff] transition-colors hover:bg-[#b9a5ff] hover:text-[#0b0914]"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Add</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {needsKeysFallback && (
                    <div
                      role="status"
                      className="rounded-xl border border-[#b9a5ff]/30 bg-[#b9a5ff]/[0.08] p-4 text-[13px] leading-[1.55] text-[#e5defa]"
                    >
                      <div className="flex items-start gap-2.5">
                        <Info
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#b9a5ff]"
                          aria-hidden="true"
                        />
                        <div className="w-full space-y-2.5">
                          {isBundleApplied &&
                          items.length === NEW_YEAR_BUNDLE_OFFER.bookCount &&
                          isSafeHttpsUrl(NEW_YEAR_BUNDLE_OFFER.paymentLinkUrl) ? (
                            <>
                              <p>
                                Complete your{' '}
                                <strong>
                                  {NEW_YEAR_BUNDLE_OFFER.label} (Set of{' '}
                                  {NEW_YEAR_BUNDLE_OFFER.bookCount})
                                </strong>{' '}
                                right now using our direct Razorpay bundle link:
                              </p>
                              <a
                                href={NEW_YEAR_BUNDLE_OFFER.paymentLinkUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between gap-2 rounded-lg bg-amber-300 px-3.5 py-2.5 text-[13px] font-bold text-[#181105] transition-colors hover:bg-amber-200 tabular-nums"
                              >
                                <span>{NEW_YEAR_BUNDLE_OFFER.title}</span>
                                <span className="inline-flex shrink-0 items-center gap-1">
                                  Pay ₹{NEW_YEAR_BUNDLE_OFFER.priceInr}
                                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                </span>
                              </a>
                            </>
                          ) : (
                            <>
                              <p>
                                <strong>
                                  {isBundleApplied
                                    ? `₹${NEW_YEAR_BUNDLE_OFFER.priceInr} Set-of-4 bundle checkout`
                                    : 'Single-payment bundle checkout'}
                                </strong>{' '}
                                requires{' '}
                                <code className="font-mono text-[11.5px]">RAZORPAY_KEY_ID</code> and{' '}
                                <code className="font-mono text-[11.5px]">
                                  RAZORPAY_KEY_SECRET
                                </code>{' '}
                                {isBundleApplied ? (
                                  <>
                                    (or{' '}
                                    <code className="font-mono text-[11.5px]">
                                      {NEW_YEAR_BUNDLE_OFFER.paymentEnvVar}
                                    </code>
                                    ){' '}
                                  </>
                                ) : null}
                                in your server environment to start Razorpay Checkout.
                              </p>
                              {items.some((book) => isSafeHttpsUrl(book.paymentLinkUrl)) ? (
                                <div className="space-y-2 pt-1">
                                  {items.map((book) =>
                                    isSafeHttpsUrl(book.paymentLinkUrl) ? (
                                      <a
                                        key={book.slug}
                                        href={book.paymentLinkUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between gap-2 rounded-lg bg-[#0b0913] px-3.5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:text-[#b9a5ff]"
                                      >
                                        <span className="truncate">{book.shortTitle}</span>
                                        <span className="inline-flex shrink-0 items-center gap-1 text-[#b9a5ff] tabular-nums">
                                          Pay ₹{book.priceInr}
                                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                        </span>
                                      </a>
                                    ) : null
                                  )}
                                </div>
                              ) : null}
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {errorMessage && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-400/35 bg-red-500/10 px-4 py-3 text-[13px] font-medium text-red-200"
                    >
                      {errorMessage}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-white/[0.08] bg-[#12101c] px-5 py-5 sm:px-6">
                {isBundleApplied && (
                  <div className="mb-3 space-y-1 border-b border-white/[0.08] pb-3 text-[12.5px]">
                    <div className="flex items-center justify-between text-[#9c96b0]">
                      <span>Regular total</span>
                      <span className="line-through tabular-nums">₹{subtotalInr}</span>
                    </div>
                    <div className="flex items-center justify-between font-semibold text-emerald-300">
                      <span>{NEW_YEAR_BUNDLE_OFFER.label} discount</span>
                      <span className="tabular-nums">−₹{discountInr}</span>
                    </div>
                  </div>
                )}

                <div className="mb-4 flex items-baseline justify-between">
                  <div>
                    <span className="block text-[11.5px] font-semibold tracking-[0.1em] text-[#9c96b0] uppercase">
                      {isBundleApplied
                        ? items.length > NEW_YEAR_BUNDLE_OFFER.bookCount
                          ? `Total (${NEW_YEAR_BUNDLE_OFFER.bookCount} AI Bundle + ${items.length - NEW_YEAR_BUNDLE_OFFER.bookCount} extra)`
                          : `Bundle Total (${items.length} AI eBooks)`
                        : `Total (${items.length} ${items.length === 1 ? 'eBook' : 'eBooks'})`}
                    </span>
                    <span className="text-[12px] text-[#7d7794]">
                      One-time payment · Digital PDF
                    </span>
                  </div>
                  <span
                    className={`font-display text-[1.95rem] leading-none font-extrabold tracking-[-0.03em] tabular-nums ${
                      isBundleApplied ? 'text-amber-300' : 'text-white'
                    }`}
                  >
                    ₹{totalInr}
                  </span>
                </div>

                {items.length === 1 && isSafeHttpsUrl(items[0].paymentLinkUrl) ? (
                  <a
                    href={items[0].paymentLinkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#b9a5ff] px-6 py-3 text-[14.5px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cbbaff]"
                  >
                    <span>Pay ₹{totalInr} with Razorpay</span>
                    <ArrowUpRight className="h-4.5 w-4.5" strokeWidth={2.3} aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={handleCheckout}
                    disabled={checkingOut}
                    className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#b9a5ff] px-6 py-3 text-[14.5px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cbbaff] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {checkingOut ? (
                      <>
                        <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
                        <span>Opening Razorpay…</span>
                      </>
                    ) : (
                      <>
                        <span>Pay ₹{totalInr} with Razorpay</span>
                        <ArrowUpRight className="h-4.5 w-4.5" strokeWidth={2.3} aria-hidden="true" />
                      </>
                    )}
                  </button>
                )}

                <div className="mt-3 flex items-center justify-between text-[12.5px]">
                  <Link
                    href="/cart"
                    onClick={closeCart}
                    className="font-semibold text-[#b9a5ff] hover:text-[#d4c7ff]"
                  >
                    View full cart
                  </Link>
                  <span className="inline-flex items-center gap-1.5 text-[#8b859e]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#b9a5ff]" aria-hidden="true" />
                    <span>Secure checkout</span>
                  </span>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
