'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Info, Loader2, Lock, Mail, User, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useAuth } from './AuthContext';
import { BrandMark } from './BrandMark';

function formatAuthError(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';

  switch (code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Google sign-in popup was closed before finishing.';
    case 'auth/popup-blocked':
      return 'Your browser blocked the sign-in popup. Allow popups for this site and try again.';
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is not turned on in Firebase Console yet. Use Continue with Google, or enable Email/Password under Authentication → Sign-in method.';
    case 'auth/email-already-in-use':
      return 'An account already exists with this email. Switch to Log in or use Continue with Google.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid email or password. Please check your details and try again.';
    case 'auth/weak-password':
      return 'Please choose a password with at least 6 characters.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment before trying again.';
    default:
      return error instanceof Error && error.message
        ? error.message
        : 'Unable to sign in right now. Please try again.';
  }
}

export function AuthModal() {
  const {
    isAuthOpen,
    authMode,
    closeAuth,
    setAuthMode,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
  } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState<'google' | 'email' | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!isAuthOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeAuth();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAuthOpen, closeAuth]);

  const switchMode = (nextMode: 'login' | 'signup') => {
    setAuthMode(nextMode);
    setErrorMessage('');
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setErrorMessage('');
    setSubmitting('email');
    try {
      if (authMode === 'login') {
        await signInWithEmail(email, password);
      } else {
        await signUpWithEmail(name, email, password);
      }
      setPassword('');
    } catch (error) {
      setErrorMessage(formatAuthError(error));
    } finally {
      setSubmitting(null);
    }
  };

  const handleGoogleClick = async () => {
    if (submitting) return;
    setErrorMessage('');
    setSubmitting('google');
    try {
      await signInWithGoogle();
    } catch (error) {
      setErrorMessage(formatAuthError(error));
    } finally {
      setSubmitting(null);
    }
  };

  return (
    <AnimatePresence>
      {isAuthOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeAuth}
            className="absolute inset-0 bg-[#05040a]/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={authMode === 'login' ? 'Log in to ThinkEbooks' : 'Create a ThinkEbooks account'}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[440px] overflow-hidden rounded-2xl border border-white/[0.1] bg-[#12101c] p-6 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.8)] sm:p-8"
          >
            <button
              type="button"
              onClick={closeAuth}
              aria-label="Close sign in dialog"
              className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#9c96b0] transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            </button>

            <BrandMark className="mb-6" />

            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
              {authMode === 'login' ? 'Member Access' : 'Create Account'}
            </p>
            <h2 className="mt-1.5 font-display text-[1.65rem] leading-[1.15] font-bold tracking-[-0.025em] text-white">
              {authMode === 'login' ? 'Welcome back' : 'Join ThinkEbooks'}
            </h2>
            <p className="mt-1.5 text-[14px] leading-[1.55] text-[#9c96b0]">
              {authMode === 'login'
                ? 'Log in to sync your wishlist and download library across devices.'
                : 'Sign up to save guides to your wishlist and keep your downloads organized.'}
            </p>

            {/* Mode tabs */}
            <div className="mt-6 grid grid-cols-2 rounded-xl border border-white/[0.08] bg-[#0b0913] p-1">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`h-9 cursor-pointer rounded-lg text-[13.5px] font-semibold transition-colors ${
                  authMode === 'login'
                    ? 'bg-[#1f1b30] text-white'
                    : 'text-[#9c96b0] hover:text-white'
                }`}
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => switchMode('signup')}
                className={`h-9 cursor-pointer rounded-lg text-[13.5px] font-semibold transition-colors ${
                  authMode === 'signup'
                    ? 'bg-[#1f1b30] text-white'
                    : 'text-[#9c96b0] hover:text-white'
                }`}
              >
                Sign up
              </button>
            </div>

            {/* Continue with Google */}
            <button
              type="button"
              onClick={handleGoogleClick}
              disabled={submitting !== null}
              className="mt-5 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 text-[14px] font-semibold text-white transition-colors hover:border-[#b9a5ff]/45 hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting === 'google' ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#b9a5ff]" aria-hidden="true" />
              ) : (
                <span
                  aria-hidden="true"
                  className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white text-[12px] font-extrabold text-[#0b0914]"
                >
                  G
                </span>
              )}
              <span>Continue with Google</span>
            </button>

            <div className="my-5 flex items-center gap-3 text-[11.5px] font-medium tracking-[0.08em] text-[#7d7794] uppercase">
              <span className="h-px flex-1 bg-white/[0.08]" />
              <span>or use email</span>
              <span className="h-px flex-1 bg-white/[0.08]" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {authMode === 'signup' && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="mb-1.5 block text-[12.5px] font-medium text-[#d8d3e8]"
                  >
                    Full name
                  </label>
                  <div className="relative">
                    <User
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7d7794]"
                      aria-hidden="true"
                    />
                    <input
                      id="auth-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      maxLength={100}
                      placeholder="Your full name"
                      className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#0b0913] pl-10 pr-4 text-[14px] text-white placeholder-[#6b6580] outline-none transition-colors focus:border-[#b9a5ff]/60"
                    />
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="mb-1.5 block text-[12.5px] font-medium text-[#d8d3e8]"
                >
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7d7794]"
                    aria-hidden="true"
                  />
                  <input
                    id="auth-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    maxLength={150}
                    placeholder="you@example.com"
                    className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#0b0913] pl-10 pr-4 text-[14px] text-white placeholder-[#6b6580] outline-none transition-colors focus:border-[#b9a5ff]/60"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="mb-1.5 block text-[12.5px] font-medium text-[#d8d3e8]"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7d7794]"
                    aria-hidden="true"
                  />
                  <input
                    id="auth-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    placeholder="At least 6 characters"
                    className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#0b0913] pl-10 pr-4 text-[14px] text-white placeholder-[#6b6580] outline-none transition-colors focus:border-[#b9a5ff]/60"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting !== null}
                className="mt-2 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#b9a5ff] px-5 py-2.5 text-[14.5px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cabaff] disabled:cursor-not-allowed disabled:opacity-65"
              >
                {submitting === 'email' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{authMode === 'login' ? 'Logging in…' : 'Creating account…'}</span>
                  </>
                ) : (
                  <>
                    <span>{authMode === 'login' ? 'Log in' : 'Create account'}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>

            {errorMessage && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-300/30 bg-amber-500/10 p-3.5 text-[12.5px] leading-[1.55] text-amber-100"
              >
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            )}

            <p className="mt-5 text-center text-[13px] text-[#9c96b0]">
              {authMode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button
                type="button"
                onClick={() => switchMode(authMode === 'login' ? 'signup' : 'login')}
                className="cursor-pointer font-semibold text-[#b9a5ff] hover:text-[#d1c3ff]"
              >
                {authMode === 'login' ? 'Sign up' : 'Log in'}
              </button>
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
