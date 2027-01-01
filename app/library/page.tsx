'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  BookOpen,
  Heart,
  Info,
  Lock,
  LogOut,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { useAuth } from '@/components/AuthContext';
import { BuyNowAction } from '@/components/BuyNowAction';
import { EbookCover } from '@/components/EbookCover';
import { FinalCtaAndFooter } from '@/components/FinalCtaAndFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { useWishlist } from '@/components/WishlistProvider';

export default function LibraryPage() {
  const {
    user,
    displayName,
    authReady,
    openAuth,
    resendVerificationEmail,
    reloadUser,
    logOut,
  } = useAuth();
  const { items: wishlistItems, removeFromWishlist } = useWishlist();
  const [verificationStatus, setVerificationStatus] = useState('');
  const [checking, setChecking] = useState(false);

  const handleResend = async () => {
    try {
      await resendVerificationEmail();
      setVerificationStatus('Verification link sent! Please check your inbox and spam folder.');
    } catch {
      setVerificationStatus('Could not send email right now. Please wait a moment and try again.');
    }
  };

  const handleCheckVerified = async () => {
    setChecking(true);
    setVerificationStatus('');
    try {
      const verified = await reloadUser();
      setVerificationStatus(
        verified
          ? 'Email verified! Your wishlist is now synced to the cloud.'
          : 'Not verified yet. Open the link in your email inbox, then tap Check again.'
      );
    } catch {
      setVerificationStatus('Could not refresh account status right now.');
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#09080f] text-[#f5f3ff]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
          03 · My Account
        </p>
        <h1 className="mt-2 font-display text-[clamp(2.2rem,4vw,3rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-white">
          Your download library
        </h1>
        <p className="mt-2 text-[15px] text-[#9c96b0]">
          Your purchased ebooks and saved wishlist, all in one place.
        </p>

        {user && !user.emailVerified && (
          <div
            role="status"
            className="mt-6 flex flex-col gap-3 rounded-2xl border border-amber-300/30 bg-amber-500/10 p-4 text-[13.5px] text-amber-100 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              <div>
                <p>
                  Verify your email address (<strong>{user.email}</strong>) to enable cloud wishlist sync across devices.
                </p>
                {verificationStatus && (
                  <p className="mt-1 text-[12.5px] text-amber-200">{verificationStatus}</p>
                )}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={handleCheckVerified}
                disabled={checking}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-amber-300/20 px-3 py-1.5 text-[12.5px] font-semibold text-white hover:bg-amber-300/30 disabled:opacity-60"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${checking ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>Check status</span>
              </button>
              <button
                type="button"
                onClick={handleResend}
                className="cursor-pointer rounded-lg border border-amber-200/35 px-3 py-1.5 text-[12.5px] font-semibold text-white hover:bg-amber-300/15"
              >
                Resend link
              </button>
            </div>
          </div>
        )}

        <div className="mt-9 grid items-start gap-7 lg:grid-cols-[1.6fr_0.85fr]">
          {/* Left column: Purchased ebooks & Wishlist */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#12101c] p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <h2 className="font-display text-[1.2rem] font-bold text-white">
                  Purchased ebooks
                </h2>
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#b9a5ff] uppercase">
                  {user ? 'Signed in' : 'Sign in to sync'}
                </span>
              </div>

              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#b9a5ff]/25 bg-[#b9a5ff]/10 text-[#b9a5ff]">
                  {user ? <BookOpen className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
                </div>
                <p className="font-display text-[1.1rem] font-bold text-white">
                  {user ? 'Your verified downloads appear here' : 'Sign in to access your account'}
                </p>
                <p className="mt-1.5 max-w-[42ch] text-[14px] leading-[1.6] text-[#9c96b0]">
                  Already bought an eBook? Use the instant download link on your Razorpay thank-you page anytime to save your PDF offline.
                </p>
                {!user && authReady && (
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => openAuth('login')}
                      className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl bg-[#b9a5ff] px-5 text-[14px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cbbaff]"
                    >
                      Log in
                    </button>
                    <button
                      type="button"
                      onClick={() => openAuth('signup')}
                      className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border border-white/[0.14] px-5 text-[14px] font-semibold text-white transition-colors hover:border-[#b9a5ff]/45"
                    >
                      Sign up
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Wishlist preview */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#12101c] p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2">
                  <Heart className="h-4.5 w-4.5 text-[#b9a5ff]" aria-hidden="true" />
                  <h2 className="font-display text-[1.2rem] font-bold text-white">
                    Saved wishlist
                  </h2>
                </div>
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#9c96b0] uppercase tabular-nums">
                  {wishlistItems.length} {wishlistItems.length === 1 ? 'ebook' : 'ebooks'}
                </span>
              </div>

              {wishlistItems.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="text-[14px] text-[#9c96b0]">
                    Save guides with the heart icon to compare or buy them later.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-white/[0.08]">
                  {wishlistItems.map((book) => (
                    <li key={book.slug} className="flex items-center gap-4 py-4">
                      <Link href={`/ebooks/${book.slug}`} className="shrink-0">
                        <EbookCover ebook={book} size="thumb" />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/ebooks/${book.slug}`}
                          className="font-display text-[1rem] font-bold text-white hover:text-[#cbbaff]"
                        >
                          {book.title}
                        </Link>
                        <p className="mt-0.5 text-[12.5px] text-[#8b859e] tabular-nums">
                          {book.pdfPageCount} pages · ₹{book.priceInr}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <BuyNowAction
                          ebook={book}
                          className="inline-flex h-9 items-center gap-1 rounded-lg bg-[#b9a5ff] px-3.5 text-[12.5px] font-semibold text-[#0b0914] hover:bg-[#cbbaff]"
                        >
                          <span>Buy</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </BuyNowAction>
                        <button
                          type="button"
                          onClick={() => removeFromWishlist(book.slug)}
                          aria-label={`Remove ${book.title} from wishlist`}
                          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/[0.1] text-[#9c96b0] hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Right column: My Account card */}
          <aside className="space-y-4">
            <div className="rounded-2xl border border-white/[0.08] bg-[#12101c] p-6 sm:p-7">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
                My Account
              </p>

              {user ? (
                <>
                  <div className="mt-3 flex items-center gap-3.5">
                    {user.photoURL ? (
                      <Image
                        src={user.photoURL}
                        alt={displayName || 'Reader avatar'}
                        width={44}
                        height={44}
                        sizes="44px"
                        referrerPolicy="no-referrer"
                        className="h-11 w-11 shrink-0 rounded-full border border-white/[0.15] object-cover"
                      />
                    ) : (
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#b9a5ff]/35 bg-[#b9a5ff]/15 font-display text-[1rem] font-bold text-[#cbbaff]">
                        {(displayName || 'R').charAt(0).toUpperCase()}
                      </span>
                    )}
                    <div className="min-w-0">
                      <h2 className="truncate font-display text-[1.25rem] font-bold text-white">
                        {displayName}
                      </h2>
                      <p className="truncate text-[13px] text-[#8b859e]">{user.email}</p>
                    </div>
                  </div>
                  <p className="mt-4 border-t border-white/[0.08] pt-4 text-[12.5px] leading-[1.55] text-[#8b859e]">
                    {user.emailVerified
                      ? 'Your wishlist is synced to your account in Firebase.'
                      : 'Verify your email to sync your wishlist across devices.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => void logOut()}
                    className="mt-5 inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/[0.14] bg-[#0b0913] px-4 py-2 text-[13.5px] font-semibold text-white transition-colors hover:border-[#b9a5ff]/45"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    <span>Sign out</span>
                  </button>
                </>
              ) : (
                <>
                  <h2 className="mt-2 font-display text-[1.45rem] font-bold text-white">
                    Guest Reader
                  </h2>
                  <p className="mt-1 text-[13.5px] text-[#8b859e]">
                    Sign in to save your wishlist across devices
                  </p>
                  <div className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-5">
                    <button
                      type="button"
                      onClick={() => openAuth('login')}
                      className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#0b0913] px-4 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:border-[#b9a5ff]/45"
                    >
                      <span className="inline-flex h-4.5 w-4.5 items-center justify-center rounded-full bg-white text-[10.5px] font-extrabold text-[#0b0914]">
                        G
                      </span>
                      <span>Continue with Google</span>
                    </button>
                    <p className="pt-1 text-[12.5px] leading-[1.55] text-[#8b859e]">
                      Keep a downloaded PDF copy on your device so you can read offline anytime.
                    </p>
                  </div>
                </>
              )}
            </div>

            <Link
              href="/#bestsellers"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#b9a5ff] hover:text-[#d4c7ff]"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Explore more ebooks</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </main>

      <FinalCtaAndFooter />
    </div>
  );
}
