'use client';

import { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Info,
  Loader2,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { FinalCtaAndFooter } from '@/components/FinalCtaAndFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { useCart } from '@/components/CartProvider';
import {
  calculateCartPricing,
  getEbookBySlug,
  NEW_YEAR_BUNDLE_OFFER,
  RAZORPAY_CHECKOUT_SCRIPT_URL,
  type EbookProduct,
} from '@/lib/ebooks';

type PayMethod = 'upi' | 'card' | 'netbanking';

interface RazorpayHandlerResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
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

function resolveBuyNowSlugs(rawBuyParam: string | null): EbookProduct[] {
  if (!rawBuyParam) return [];
  const seen = new Set<string>();
  const resolved: EbookProduct[] = [];
  for (const part of rawBuyParam.split(',')) {
    const slug = part.trim();
    if (!slug || seen.has(slug)) continue;
    const book = getEbookBySlug(slug);
    if (book) {
      seen.add(slug);
      resolved.push(book);
    }
  }
  return resolved;
}

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const cart = useCart();

  const buyParam = searchParams.get('buy');
  const directItems = useMemo(() => resolveBuyNowSlugs(buyParam), [buyParam]);
  const isDirectBuyNow = directItems.length > 0;

  const directPricing = useMemo(() => calculateCartPricing(directItems), [directItems]);

  const items = isDirectBuyNow ? directItems : cart.items;
  const slugs = useMemo(
    () => (isDirectBuyNow ? directItems.map((book) => book.slug) : cart.slugs),
    [isDirectBuyNow, directItems, cart.slugs]
  );
  const subtotalInr = isDirectBuyNow ? directPricing.subtotalInr : cart.subtotalInr;
  const discountInr = isDirectBuyNow ? directPricing.discountInr : cart.discountInr;
  const totalInr = isDirectBuyNow ? directPricing.totalInr : cart.totalInr;
  const isBundleApplied = isDirectBuyNow ? directPricing.isBundleApplied : cart.isBundleApplied;
  const remainingForBundleCount = isDirectBuyNow
    ? directPricing.remainingForBundleCount
    : cart.remainingForBundleCount;

  const handleUpgradeToBundle = () => {
    if (isDirectBuyNow) {
      router.replace(`/checkout?buy=${NEW_YEAR_BUNDLE_OFFER.slugs.join(',')}`);
    } else {
      cart.addBundle(false);
    }
  };

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [method, setMethod] = useState<PayMethod>('upi');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [missingKeys, setMissingKeys] = useState(false);

  const handlePay = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (items.length === 0 || submitting) return;

    setErrorMessage('');
    setMissingKeys(false);

    // For a single book, open its verified live Razorpay payment link directly if configured
    if (items.length === 1 && isSafeHttpsUrl(items[0].paymentLinkUrl)) {
      window.open(items[0].paymentLinkUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slugs }),
      });
      const data = await response.json();

      if (!response.ok) {
        if (data?.reason === 'missing_keys') {
          setMissingKeys(true);
          return;
        }
        setErrorMessage(
          typeof data?.error === 'string'
            ? data.error
            : 'Unable to start Razorpay checkout right now. Please try again.'
        );
        return;
      }

      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        setErrorMessage('Could not load Razorpay checkout. Please check your connection.');
        return;
      }

      const checkout = new window.Razorpay({
        key: data.keyId,
        amount: data.amountPaise,
        currency: data.currency,
        name: 'ThinkEbooks',
        description: isBundleApplied
          ? items.length > NEW_YEAR_BUNDLE_OFFER.bookCount
            ? `${NEW_YEAR_BUNDLE_OFFER.label} — 4 AI eBooks + ${items.length - NEW_YEAR_BUNDLE_OFFER.bookCount} extra guide${items.length - NEW_YEAR_BUNDLE_OFFER.bookCount === 1 ? '' : 's'}`
            : `${NEW_YEAR_BUNDLE_OFFER.label} — ${NEW_YEAR_BUNDLE_OFFER.title} (₹${NEW_YEAR_BUNDLE_OFFER.priceInr})`
          : `${items.length} ThinkEbooks PDF Guides`,
        order_id: data.orderId,
        prefill: {
          name: fullName.trim(),
          email: email.trim(),
        },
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
              setErrorMessage(
                'Payment received, but verification failed. Please save your payment ID and contact support.'
              );
              setSubmitting(false);
              return;
            }

            if (isDirectBuyNow) {
              // Only remove the purchased books if the user already had them in their cart
              slugs.forEach((purchasedSlug) => cart.removeItem(purchasedSlug));
            } else {
              cart.clearCart();
            }
            router.push(verifyData.redirectUrl);
          } catch {
            setErrorMessage(
              'Payment could not be verified automatically. Please save your payment ID and contact support.'
            );
            setSubmitting(false);
          }
        },
        modal: {
          ondismiss: () => setSubmitting(false),
        },
      });

      checkout.open();
    } catch {
      setErrorMessage('Network error while starting checkout. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#09080f] text-[#f5f3ff]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
          02 · Checkout
        </p>
        <h1 className="mt-2 font-display text-[clamp(2.2rem,4vw,3rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-white">
          Secure checkout
        </h1>
        <p className="mt-2 text-[15px] text-[#9c96b0]">
          Add your contact details and choose how to pay.
        </p>

        {items.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#12101c] p-12 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#b9a5ff]/25 bg-[#b9a5ff]/10 text-[#b9a5ff]">
              <ShoppingBag className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="font-display text-[1.35rem] font-bold text-white">
              Nothing to check out yet
            </h2>
            <p className="mx-auto mt-2 max-w-[38ch] text-[14.5px] text-[#9c96b0]">
              Add at least one eBook to your cart to continue to payment.
            </p>
            <Link
              href="/#bestsellers"
              className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#b9a5ff] px-6 py-2.5 text-[14.5px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cbbaff]"
            >
              <span>Browse eBooks</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handlePay}
            className="mt-9 grid items-start gap-7 lg:grid-cols-[1.6fr_0.9fr]"
          >
            <div className="space-y-6">
              {/* Contact details card matching Screenshot 2 */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#12101c] p-6 sm:p-7">
                <h2 className="font-display text-[1.2rem] font-bold text-white">
                  Contact details
                </h2>
                <p className="mt-1 text-[13.5px] text-[#9c96b0]">
                  We’ll keep your order reference tied to this email address.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="mb-1.5 block text-[12.5px] font-medium text-[#d8d3e8]"
                    >
                      Full name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#0b0913] px-3.5 text-[14px] text-white placeholder-[#6b6580] outline-none transition-colors focus:border-[#b9a5ff]/60"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-email"
                      className="mb-1.5 block text-[12.5px] font-medium text-[#d8d3e8]"
                    >
                      Email address
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#0b0913] px-3.5 text-[14px] text-white placeholder-[#6b6580] outline-none transition-colors focus:border-[#b9a5ff]/60"
                    />
                  </div>
                </div>
              </div>

              {/* Payment method card matching Screenshot 2 */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#12101c] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-[1.2rem] font-bold text-white">
                    Payment method
                  </h2>
                  <span className="text-[13px] font-semibold text-[#b9a5ff]">Razorpay</span>
                </div>

                <div className="mt-5 space-y-3">
                  {[
                    { id: 'upi' as PayMethod, title: 'UPI', desc: 'Google Pay, PhonePe, Paytm' },
                    { id: 'card' as PayMethod, title: 'Cards', desc: 'Credit or debit card' },
                    {
                      id: 'netbanking' as PayMethod,
                      title: 'Netbanking',
                      desc: 'Pay from your bank account',
                    },
                  ].map((option) => {
                    const active = method === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setMethod(option.id)}
                        className={`flex w-full cursor-pointer items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-colors ${
                          active
                            ? 'border-[#b9a5ff]/55 bg-[#b9a5ff]/[0.1]'
                            : 'border-white/[0.08] bg-[#0b0913] hover:border-white/[0.18]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border ${
                            active ? 'border-[#b9a5ff]' : 'border-white/30'
                          }`}
                        >
                          {active && <span className="h-2.5 w-2.5 rounded-full bg-[#b9a5ff]" />}
                        </span>
                        <div>
                          <span className="block text-[14px] font-semibold text-white">
                            {option.title}
                          </span>
                          <span className="block text-[12.5px] text-[#8b859e]">{option.desc}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {missingKeys && (
                  <div
                    role="status"
                    className="mt-5 rounded-xl border border-[#b9a5ff]/30 bg-[#b9a5ff]/[0.08] p-4 text-[13px] leading-[1.55] text-[#e5defa]"
                  >
                    <div className="flex items-start gap-2.5">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#b9a5ff]" aria-hidden="true" />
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
                              using our direct Razorpay bundle link:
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
                              needs{' '}
                              <code className="font-mono text-[11.5px]">RAZORPAY_KEY_ID</code> and{' '}
                              <code className="font-mono text-[11.5px]">RAZORPAY_KEY_SECRET</code>{' '}
                              {isBundleApplied ? (
                                <>
                                  (or{' '}
                                  <code className="font-mono text-[11.5px]">
                                    {NEW_YEAR_BUNDLE_OFFER.paymentEnvVar}
                                  </code>
                                  ){' '}
                                </>
                              ) : null}
                              in server environment variables to start Razorpay Checkout.
                            </p>
                            {items.some((book) => isSafeHttpsUrl(book.paymentLinkUrl)) ? (
                              <div className="space-y-2">
                                {items.map((book) =>
                                  isSafeHttpsUrl(book.paymentLinkUrl) ? (
                                    <a
                                      key={book.slug}
                                      href={book.paymentLinkUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center justify-between gap-2 rounded-lg bg-[#0b0913] px-3.5 py-2.5 text-[13px] font-semibold text-white hover:text-[#b9a5ff]"
                                    >
                                      <span className="truncate">{book.title}</span>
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
                    className="mt-4 rounded-xl border border-red-400/35 bg-red-500/10 px-4 py-3 text-[13px] text-red-200"
                  >
                    {errorMessage}
                  </div>
                )}
              </div>
            </div>

            {/* Order summary matching Screenshot 2 */}
            <aside className="space-y-4 lg:sticky lg:top-[92px]">
              <div className="rounded-2xl border border-white/[0.08] bg-[#12101c] p-6 sm:p-7">
                <h2 className="font-display text-[1.2rem] font-bold text-white">Order summary</h2>

                <ul className="mt-4 space-y-2.5 border-b border-white/[0.08] pb-4 text-[13.5px]">
                  {items.map((book) => (
                    <li key={book.slug} className="flex items-center justify-between gap-3">
                      <span className="truncate text-[#d8d3e8]">{book.shortTitle}</span>
                      <span className="shrink-0 font-medium text-white tabular-nums">
                        ₹{book.priceInr}
                      </span>
                    </li>
                  ))}
                </ul>

                {isBundleApplied ? (
                  <div className="mt-4 rounded-xl border border-amber-300/35 bg-amber-300/10 px-3.5 py-2.5 text-[12.5px] text-amber-200">
                    <span className="inline-flex items-center gap-1.5 font-bold">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {NEW_YEAR_BUNDLE_OFFER.label} Applied (Save ₹{discountInr})
                    </span>
                  </div>
                ) : (
                  <div className="mt-4 rounded-xl border border-amber-300/30 bg-amber-300/[0.08] px-3.5 py-3 text-[12.5px] text-[#f5eedc]">
                    <p>
                      Add {remainingForBundleCount} more AI{' '}
                      {remainingForBundleCount === 1 ? 'eBook' : 'eBooks'} for all{' '}
                      {NEW_YEAR_BUNDLE_OFFER.bookCount} AI guides at{' '}
                      <strong className="text-amber-300 tabular-nums">
                        ₹{NEW_YEAR_BUNDLE_OFFER.priceInr}
                      </strong>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={handleUpgradeToBundle}
                      className="mt-2 inline-flex cursor-pointer items-center gap-1 font-bold text-amber-300 hover:text-amber-200"
                    >
                      <span>Upgrade to Set of 4 — ₹{NEW_YEAR_BUNDLE_OFFER.priceInr}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}

                <div className="mt-4 space-y-2.5 border-b border-white/[0.08] pb-4 text-[14px]">
                  <div className="flex items-center justify-between text-[#a5a0b8]">
                    <span>Subtotal</span>
                    <span
                      className={`font-medium tabular-nums ${
                        isBundleApplied ? 'text-[#8b859e] line-through' : 'text-white'
                      }`}
                    >
                      ₹{subtotalInr}
                    </span>
                  </div>
                  {isBundleApplied && (
                    <div className="flex items-center justify-between text-emerald-300">
                      <span>{NEW_YEAR_BUNDLE_OFFER.label}</span>
                      <span className="font-semibold tabular-nums">−₹{discountInr}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-[#a5a0b8]">
                    <span>Delivery</span>
                    <span className="font-medium text-white">Digital · free</span>
                  </div>
                </div>

                <div className="mt-4 flex items-baseline justify-between">
                  <span className="font-display text-[1rem] font-bold text-white">Total</span>
                  <span
                    className={`font-display text-[1.65rem] font-extrabold tabular-nums ${
                      isBundleApplied ? 'text-amber-300' : 'text-white'
                    }`}
                  >
                    ₹{totalInr}
                  </span>
                </div>

                <p className="mt-2 text-[12px] text-[#8b859e]">
                  All prices in INR. Taxes included.
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-5 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#b9a5ff] px-5 py-3 text-[14.5px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cbbaff] disabled:opacity-70 tabular-nums"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
                      <span>Opening Razorpay…</span>
                    </>
                  ) : (
                    <span>Pay ₹{totalInr} with Razorpay</span>
                  )}
                </button>

                <p className="mt-3 text-[12px] leading-[1.55] text-[#8b859e]">
                  You’ll get instant access to your PDF download page right after payment.
                </p>
              </div>

              <Link
                href={isDirectBuyNow ? '/ebooks' : '/cart'}
                className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#b9a5ff] hover:text-[#d4c7ff]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{isDirectBuyNow ? 'Cancel & back to eBooks' : 'Return to cart'}</span>
              </Link>
            </aside>
          </form>
        )}
      </main>

      <FinalCtaAndFooter />
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col bg-[#09080f] text-[#f5f3ff]">
          <SiteHeader />
          <main className="mx-auto flex w-full max-w-[1200px] flex-1 items-center justify-center px-5 py-16">
            <Loader2 className="h-6 w-6 animate-spin text-[#b9a5ff]" aria-hidden="true" />
          </main>
          <FinalCtaAndFooter />
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
