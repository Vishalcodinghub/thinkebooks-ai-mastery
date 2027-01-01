'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import {
  Check,
  Loader2,
  MessageSquarePlus,
  Pencil,
  ShieldCheck,
  Star,
  Trash2,
} from 'lucide-react';
import { EBOOKS, NEW_YEAR_BUNDLE_OFFER } from '@/lib/ebooks';
import { db } from '@/lib/firebase';
import { handleFirestoreError, OperationType } from '@/lib/firestoreErrors';
import { useAuth } from './AuthContext';

const BUNDLE_SLUG = 'all-bundle';

const REVIEW_BOOK_OPTIONS = [
  { slug: BUNDLE_SLUG, label: `All ${NEW_YEAR_BUNDLE_OFFER.bookCount} eBooks (New Year Set)` },
  ...EBOOKS.map((book) => ({ slug: book.slug, label: book.title })),
];

const ALLOWED_SLUGS = new Set(REVIEW_BOOK_OPTIONS.map((opt) => opt.slug));

const RATING_LABELS: Record<number, string> = {
  1: 'Needs work',
  2: 'Fair',
  3: 'Helpful',
  4: 'Very good',
  5: 'Excellent',
};

interface ReaderReview {
  id: string;
  ownerId: string;
  displayName: string;
  ebookSlug: string;
  rating: number;
  comment: string;
  published: boolean;
  createdAtMs: number;
  updatedAtMs: number;
}

function toMillis(value: unknown): number {
  if (
    value &&
    typeof value === 'object' &&
    'toMillis' in value &&
    typeof (value as Timestamp).toMillis === 'function'
  ) {
    return (value as Timestamp).toMillis();
  }
  return Date.now();
}

function getBookLabel(slug: string): string {
  if (slug === BUNDLE_SLUG) return 'Complete Set of 4';
  return EBOOKS.find((b) => b.slug === slug)?.shortTitle ?? 'ThinkEbooks Guide';
}

function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'R';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function formatDate(ms: number): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(ms));
  } catch {
    return '';
  }
}

function StarRow({
  rating,
  size = 'sm',
}: {
  rating: number;
  size?: 'sm' | 'md';
}) {
  const cls = size === 'md' ? 'h-5 w-5' : 'h-4 w-4';
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((value) => (
        <Star
          key={value}
          className={`${cls} ${
            value <= rating ? 'fill-amber-300 text-amber-300' : 'text-white/20'
          }`}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

async function fetchPublishedReviews(): Promise<ReaderReview[]> {
  const q = query(
    collection(db, 'reviews'),
    where('published', '==', true),
    limit(25)
  );
  const snap = await getDocs(q);
  const rows: ReaderReview[] = [];
  snap.forEach((docSnap) => {
    const data = docSnap.data();
    if (
      typeof data.ownerId !== 'string' ||
      typeof data.displayName !== 'string' ||
      typeof data.ebookSlug !== 'string' ||
      typeof data.rating !== 'number' ||
      typeof data.comment !== 'string'
    ) {
      return;
    }
    rows.push({
      id: docSnap.id,
      ownerId: data.ownerId,
      displayName: data.displayName,
      ebookSlug: data.ebookSlug,
      rating: Math.min(5, Math.max(1, Math.round(data.rating))),
      comment: data.comment,
      published: Boolean(data.published),
      createdAtMs: toMillis(data.createdAt),
      updatedAtMs: toMillis(data.updatedAt),
    });
  });
  rows.sort((a, b) => b.createdAtMs - a.createdAtMs);
  return rows;
}

export function ReaderReviewsSection() {
  const { user, displayName: authDisplayName, openAuth, resendVerificationEmail } = useAuth();

  const [reviews, setReviews] = useState<ReaderReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [composerOpen, setComposerOpen] = useState(false);
  const [reviewerName, setReviewerName] = useState('');
  const [ebookSlug, setEbookSlug] = useState(BUNDLE_SLUG);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [verificationNotice, setVerificationNotice] = useState('');

  const loadReviews = useCallback(async () => {
    setLoadError('');
    try {
      const rows = await fetchPublishedReviews();
      setReviews(rows);
    } catch (error) {
      console.error('Reader reviews load warning:', error);
      setLoadError('Reviews could not be loaded right now.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchPublishedReviews()
      .then((rows) => {
        if (!active) return;
        setReviews(rows);
        setLoadError('');
      })
      .catch((error) => {
        if (!active) return;
        console.error('Reader reviews load warning:', error);
        setLoadError('Reviews could not be loaded right now.');
      })
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const myReview = useMemo(
    () => (user ? reviews.find((item) => item.ownerId === user.uid) ?? null : null),
    [reviews, user]
  );

  const stats = useMemo(() => {
    if (reviews.length === 0) {
      return { count: 0, average: 0, distribution: [5, 4, 3, 2, 1].map((s) => ({ stars: s, count: 0, pct: 0 })) };
    }
    const sum = reviews.reduce((acc, item) => acc + item.rating, 0);
    const distribution = [5, 4, 3, 2, 1].map((stars) => {
      const count = reviews.filter((item) => item.rating === stars).length;
      return {
        stars,
        count,
        pct: Math.round((count / reviews.length) * 100),
      };
    });
    return {
      count: reviews.length,
      average: sum / reviews.length,
      distribution,
    };
  }, [reviews]);

  const handleOpenComposer = () => {
    setFormError('');
    setSuccessMessage('');
    setVerificationNotice('');
    if (!user) {
      openAuth('login');
      return;
    }
    if (myReview) {
      setReviewerName(myReview.displayName);
      setEbookSlug(ALLOWED_SLUGS.has(myReview.ebookSlug) ? myReview.ebookSlug : BUNDLE_SLUG);
      setRating(myReview.rating);
      setComment(myReview.comment);
    } else {
      setReviewerName(authDisplayName || '');
      setEbookSlug(BUNDLE_SLUG);
      setRating(5);
      setComment('');
    }
    setComposerOpen(true);
  };

  const handleResendVerification = async () => {
    setVerificationNotice('');
    try {
      await resendVerificationEmail();
      setVerificationNotice('Verification email sent. Verify your email, then refresh this page.');
    } catch {
      setVerificationNotice('Could not send verification email right now. Please try again shortly.');
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) {
      openAuth('login');
      return;
    }
    if (!user.emailVerified) {
      setFormError('Please verify your email address before posting a review.');
      return;
    }

    const cleanName = reviewerName.trim();
    const cleanComment = comment.trim();
    const cleanRating = Math.min(5, Math.max(1, Math.round(rating)));
    const cleanSlug = ALLOWED_SLUGS.has(ebookSlug) ? ebookSlug : BUNDLE_SLUG;

    if (cleanName.length < 2 || cleanName.length > 60) {
      setFormError('Please enter a display name between 2 and 60 characters.');
      return;
    }
    if (cleanComment.length < 10 || cleanComment.length > 600) {
      setFormError('Please write at least 10 characters (up to 600 characters).');
      return;
    }

    setSubmitting(true);
    setFormError('');
    setSuccessMessage('');

    const path = `reviews/${user.uid}`;
    const ref = doc(db, 'reviews', user.uid);

    try {
      await user.getIdToken();
      if (myReview) {
        await updateDoc(ref, {
          displayName: cleanName,
          ebookSlug: cleanSlug,
          rating: cleanRating,
          comment: cleanComment,
          updatedAt: serverTimestamp(),
        });
        setSuccessMessage('Your review has been updated.');
      } else {
        await setDoc(ref, {
          ownerId: user.uid,
          displayName: cleanName,
          ebookSlug: cleanSlug,
          rating: cleanRating,
          comment: cleanComment,
          published: true,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setSuccessMessage('Thank you for sharing your honest review!');
      }
      setComposerOpen(false);
      await loadReviews();
    } catch (error) {
      try {
        handleFirestoreError(error, myReview ? OperationType.UPDATE : OperationType.CREATE, path);
      } catch {
        setFormError('Could not save your review right now. Please try again in a moment.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!user || !myReview || deleting) return;
    setDeleting(true);
    setFormError('');
    const path = `reviews/${user.uid}`;
    try {
      await user.getIdToken();
      await deleteDoc(doc(db, 'reviews', user.uid));
      setComposerOpen(false);
      setSuccessMessage('Your review was deleted.');
      await loadReviews();
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, path);
      } catch {
        setFormError('Could not delete your review right now.');
      }
    } finally {
      setDeleting(false);
    }
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reader-reviews-heading"
      className="mx-auto max-w-[1200px] scroll-mt-20 border-t border-white/[0.08] px-5 py-20 sm:px-8 sm:py-24"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-[620px]">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
            05 · Reader Reviews
          </p>
          <h2
            id="reader-reviews-heading"
            className="mt-2.5 font-display text-[clamp(2rem,3.8vw,2.85rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-white"
          >
            Honest notes from{' '}
            <span className="font-serif-accent font-medium italic text-[#b9a5ff]">
              real readers.
            </span>
          </h2>
          <p className="mt-3 max-w-[56ch] text-[15.5px] leading-[1.68] text-[#a5a0b8]">
            Submitted directly by verified signed-in ThinkEbooks readers — one honest review per account.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenComposer}
          className="inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#b9a5ff] px-5 py-2.5 text-[14px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cbbaff]"
        >
          {myReview ? (
            <>
              <Pencil className="h-4 w-4" aria-hidden="true" />
              <span>Edit your review</span>
            </>
          ) : (
            <>
              <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
              <span>{stats.count === 0 ? 'Write the first review' : 'Write a review'}</span>
            </>
          )}
        </button>
      </div>

      {successMessage && (
        <div
          role="status"
          className="mt-6 flex items-center gap-2.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-3 text-[14px] font-medium text-emerald-200"
        >
          <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Rating Summary + Composer / List layout */}
      <div className="mt-9 grid items-start gap-6 lg:grid-cols-[0.38fr_0.62fr]">
        {/* Summary card */}
        <aside className="rounded-2xl border border-white/[0.08] bg-[#110f1a] p-6">
          {stats.count > 0 ? (
            <>
              <div className="flex items-end gap-3">
                <span className="font-display text-[3rem] leading-none font-extrabold tracking-[-0.04em] text-white tabular-nums">
                  {stats.average.toFixed(1)}
                </span>
                <div className="pb-1">
                  <StarRow rating={Math.round(stats.average)} size="md" />
                  <p className="mt-1 text-[12.5px] text-[#9c96b0] tabular-nums">
                    Based on {stats.count} reader {stats.count === 1 ? 'review' : 'reviews'}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                {stats.distribution.map((row) => (
                  <div key={row.stars} className="flex items-center gap-3 text-[12.5px]">
                    <span className="w-8 shrink-0 font-semibold text-[#d8d3e8] tabular-nums">
                      {row.stars} ★
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.08]">
                      <div
                        className="h-full rounded-full bg-amber-300 transition-[width] duration-300"
                        style={{ width: `${row.pct}%` }}
                      />
                    </div>
                    <span className="w-8 shrink-0 text-right text-[#8b859e] tabular-nums">
                      {row.count}
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center sm:text-left">
              <StarRow rating={0} size="md" />
              <p className="mt-3 font-display text-[1.2rem] font-bold text-white">
                No reviews published yet
              </p>
              <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#9c96b0]">
                We don’t publish fabricated testimonials. Once readers share feedback after reading an edition, their verified ratings and reviews appear live here.
              </p>
            </div>
          )}

          <div className="mt-6 flex items-start gap-2 border-t border-white/[0.08] pt-4 text-[12.5px] text-[#9c96b0]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#b9a5ff]" aria-hidden="true" />
            <span>Only email-verified accounts can post or update a review.</span>
          </div>
        </aside>

        {/* Right column: Composer + Reviews */}
        <div className="space-y-5">
          {composerOpen && user && (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#b9a5ff]/35 bg-[#141122] p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-[1.2rem] font-bold text-white">
                  {myReview ? 'Update your review' : 'Share your review'}
                </h3>
                <button
                  type="button"
                  onClick={() => setComposerOpen(false)}
                  className="cursor-pointer text-[13px] font-medium text-[#9c96b0] hover:text-white"
                >
                  Cancel
                </button>
              </div>

              {!user.emailVerified && (
                <div className="mt-4 rounded-xl border border-amber-300/35 bg-amber-300/10 p-3.5 text-[13px] text-amber-100">
                  <p>Please verify your email address before submitting a review.</p>
                  <button
                    type="button"
                    onClick={handleResendVerification}
                    className="mt-2 cursor-pointer font-semibold text-amber-300 underline underline-offset-4 hover:text-amber-200"
                  >
                    Resend verification email
                  </button>
                  {verificationNotice && (
                    <p className="mt-1.5 text-[12px] text-amber-200">{verificationNotice}</p>
                  )}
                </div>
              )}

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="review-name"
                    className="mb-1.5 block text-[12.5px] font-medium text-[#d8d3e8]"
                  >
                    Your name
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={60}
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder="e.g., Priya Sharma"
                    className="h-11 w-full rounded-xl border border-white/[0.12] bg-[#0b0913] px-3.5 text-[14px] text-white placeholder-[#6b6580] outline-none focus:border-[#b9a5ff]/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-book"
                    className="mb-1.5 block text-[12.5px] font-medium text-[#d8d3e8]"
                  >
                    Which edition did you read?
                  </label>
                  <select
                    id="review-book"
                    value={ebookSlug}
                    onChange={(e) => setEbookSlug(e.target.value)}
                    className="h-11 w-full rounded-xl border border-white/[0.12] bg-[#0b0913] px-3.5 text-[14px] text-white outline-none focus:border-[#b9a5ff]/60"
                  >
                    {REVIEW_BOOK_OPTIONS.map((option) => (
                      <option key={option.slug} value={option.slug}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <span className="mb-1.5 block text-[12.5px] font-medium text-[#d8d3e8]">
                  Your rating
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-1" role="radiogroup" aria-label="Star rating">
                    {[1, 2, 3, 4, 5].map((value) => {
                      const active = value <= rating;
                      return (
                        <button
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={rating === value}
                          aria-label={`${value} star${value === 1 ? '' : 's'}`}
                          onClick={() => setRating(value)}
                          className="cursor-pointer rounded-lg p-1.5 transition-transform hover:scale-110"
                        >
                          <Star
                            className={`h-6 w-6 ${
                              active ? 'fill-amber-300 text-amber-300' : 'text-white/25'
                            }`}
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-[13px] font-medium text-amber-200">
                    {rating}/5 · {RATING_LABELS[rating]}
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between text-[12.5px]">
                  <label htmlFor="review-comment" className="font-medium text-[#d8d3e8]">
                    Your review
                  </label>
                  <span className="text-[#8b859e] tabular-nums">{comment.length}/600</span>
                </div>
                <textarea
                  id="review-comment"
                  required
                  minLength={10}
                  maxLength={600}
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share what helped you most, who the guide fits best, or what could be improved."
                  className="w-full rounded-xl border border-white/[0.12] bg-[#0b0913] px-3.5 py-3 text-[14px] leading-[1.6] text-white placeholder-[#6b6580] outline-none focus:border-[#b9a5ff]/60"
                />
              </div>

              {formError && (
                <div
                  role="alert"
                  className="mt-4 rounded-xl border border-red-400/35 bg-red-500/10 px-4 py-2.5 text-[13px] text-red-200"
                >
                  {formError}
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={submitting || !user.emailVerified}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#b9a5ff] px-5 py-2.5 text-[14px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cbbaff] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Saving…</span>
                    </>
                  ) : (
                    <span>{myReview ? 'Save changes' : 'Publish review'}</span>
                  )}
                </button>

                {myReview && (
                  <button
                    type="button"
                    onClick={handleDelete}
                    disabled={deleting}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-medium text-[#a5a0b8] transition-colors hover:text-red-300 disabled:opacity-60"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{deleting ? 'Deleting…' : 'Delete review'}</span>
                  </button>
                )}
              </div>
            </form>
          )}

          {loading ? (
            <div className="flex items-center justify-center rounded-2xl border border-white/[0.08] bg-[#110f1a] px-6 py-14 text-[14px] text-[#9c96b0]">
              <Loader2 className="mr-2.5 h-4 w-4 animate-spin text-[#b9a5ff]" aria-hidden="true" />
              <span>Loading reader reviews…</span>
            </div>
          ) : loadError ? (
            <div className="rounded-2xl border border-white/[0.08] bg-[#110f1a] px-6 py-10 text-center text-[14px] text-[#a5a0b8]">
              {loadError}
            </div>
          ) : reviews.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/[0.14] bg-[#110f1a]/80 p-8 text-center sm:p-10">
              <p className="font-display text-[1.15rem] font-bold text-white">
                Read a ThinkEbooks guide?
              </p>
              <p className="mx-auto mt-2 max-w-[46ch] text-[14.5px] leading-[1.65] text-[#9c96b0]">
                Tell fellow students and professionals which prompts, workflows, or projects stood out — your honest note helps others pick the right edition.
              </p>
              <button
                type="button"
                onClick={handleOpenComposer}
                className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#b9a5ff]/40 bg-[#b9a5ff]/10 px-5 py-2.5 text-[14px] font-semibold text-[#dfd5ff] transition-colors hover:bg-[#b9a5ff] hover:text-[#0b0914]"
              >
                <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                <span>{user ? 'Write the first review' : 'Sign in to write a review'}</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {reviews.map((review) => {
                const isMine = user?.uid === review.ownerId;
                return (
                  <article
                    key={review.id}
                    className={`flex flex-col justify-between rounded-2xl border p-6 ${
                      isMine
                        ? 'border-[#b9a5ff]/40 bg-[#151126]'
                        : 'border-white/[0.08] bg-[#110f1a]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <StarRow rating={review.rating} />
                        <span className="text-[11.5px] font-medium text-[#8b859e]">
                          {formatDate(review.createdAtMs)}
                        </span>
                      </div>

                      <p className="mt-4 text-[14.5px] leading-[1.68] text-[#eae4ff]">
                        “{review.comment}”
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#b9a5ff]/15 font-display text-[12px] font-bold text-[#d4c7ff]"
                        >
                          {getInitials(review.displayName)}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[13.5px] font-semibold text-white">
                            {review.displayName}
                            {isMine ? (
                              <span className="ml-2 text-[11px] font-medium text-[#b9a5ff]">
                                (You)
                              </span>
                            ) : null}
                          </p>
                          <p className="truncate text-[12px] text-[#8b859e]">
                            {getBookLabel(review.ebookSlug)}
                          </p>
                        </div>
                      </div>

                      {isMine && (
                        <button
                          type="button"
                          onClick={handleOpenComposer}
                          aria-label="Edit your review"
                          className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#b9a5ff] transition-colors hover:bg-white/[0.06]"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
