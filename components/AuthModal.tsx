'use client';

import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Info,
  Loader2,
  Lock,
  Mail,
  User,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FIREBASE_PROJECT_ID } from '@/lib/firebase';
import { useAuth } from './AuthContext';
import { BrandMark } from './BrandMark';

const FIREBASE_AUTH_PROVIDERS_URL = `https://console.firebase.google.com/project/${FIREBASE_PROJECT_ID}/authentication/providers`;

interface FormattedAuthError {
  message: string;
  showConsoleLink?: boolean;
}

function formatAuthError(error: unknown): FormattedAuthError {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';

  switch (code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return { message: 'Google sign-in popup was closed before finishing. Please try again.' };
    case 'auth/popup-blocked':
      return {
        message:
          'Your browser blocked the sign-in popup. Allow popups for this site and tap Continue with Google again.',
      };
    case 'auth/unauthorized-domain':
      return {
        message:
          'This domain is not authorized for Firebase sign-in yet. Add this domain under Firebase Console → Authentication → Settings → Authorized domains.',
        showConsoleLink: true,
      };
    case 'auth/operation-not-allowed':
    case 'auth/password-login-disabled':
      return {
        message:
          'Email/Password sign-in is turned off in Firebase Console right now. Use Continue with Google, or enable Email/Password under Authentication → Sign-in method.',
        showConsoleLink: true,
      };
    case 'auth/email-already-in-use':
      return {
        message: 'An account already exists with this email. Switch to Log in or use Continue with Google.',
      };
    case 'auth/account-exists-with-different-credential':
      return {
        message:
          'This email is already registered with another sign-in method. Please try Continue with Google instead.',
      };
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return { message: 'Invalid email or password. Please check your details and try again.' };
    case 'auth/weak-password':
      return { message: 'Please choose a password with at least 6 characters.' };
    case 'auth/invalid-email':
      return { message: 'Please enter a valid email address.' };
    case 'auth/network-request-failed':
      return { message: 'Network error while connecting to Firebase. Check your internet and try again.' };
    case 'auth/too-many-requests':
      return { message: 'Too many attempts. Please wait a minute before trying again.' };
    default:
      return {
        message:
          'Unable to complete sign-in right now. Please try Continue with Google or check your Firebase Console settings.',
      };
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
    sendPasswordReset,
  } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [resetView, setResetView] = useState(false);
  const [submitting, setSubmitting] = useState<'google' | 'email' | 'reset' | null>(null);
  const [errorInfo, setErrorInfo] = useState<FormattedAuthError | null>(null);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (!isAuthOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeAuth();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAuthOpen, closeAuth]);

  const handleClose = () => {
    setErrorInfo(null);
    setSuccessMessage('');
    setResetView(false);
    setPassword('');
    closeAuth();
  };

  const switchMode = (nextMode: 'login' | 'signup') => {
    setAuthMode(nextMode);
    setResetView(false);
    setErrorInfo(null);
    setSuccessMessage('');
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setErrorInfo(null);
    setSuccessMessage('');

    if (resetView) {
      setSubmitting('reset');
      try {
        await sendPasswordReset(email);
        setSuccessMessage(
          `Password reset link sent to ${email.trim()}. Check your inbox (and spam folder).`
        );
      } catch (error) {
        setErrorInfo(formatAuthError(error));
      } finally {
        setSubmitting(null);
      }
      return;
    }

    setSubmitting('email');
    try {
      if (authMode === 'login') {
        await signInWithEmail(email, password);
        setPassword('');
      } else {
        const result = await signUpWithEmail(name, email, password);
        setPassword('');
        setSuccessMessage(
          result.verificationSent
            ? `Account created! We sent a verification link to ${email.trim()}. Open it to enable cloud wishlist sync.`
            : 'Account created and signed in! You can send a verification email anytime from My Library.'
        );
      }
    } catch (error) {
      setErrorInfo(formatAuthError(error));
    } finally {
      setSubmitting(null);
    }
  };

  const handleGoogleClick = async () => {
    if (submitting) return;
    setErrorInfo(null);
    setSuccessMessage('');
    setSubmitting('google');
    try {
      await signInWithGoogle();
    } catch (error) {
      setErrorInfo(formatAuthError(error));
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
            onClick={handleClose}
            className="absolute inset-0 bg-[#05040a]/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={
              resetView
                ? 'Reset your ThinkEbooks password'
                : authMode === 'login'
                  ? 'Log in to ThinkEbooks'
                  : 'Create a ThinkEbooks account'
            }
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[92vh] w-full max-w-[440px] overflow-y-auto rounded-2xl border border-white/[0.1] bg-[#12101c] p-6 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.8)] sm:p-8"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close sign in dialog"
              className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#9c96b0] transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            </button>

            <BrandMark className="mb-6" />

            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
              {resetView
                ? 'Password Recovery'
                : authMode === 'login'
                  ? 'Member Access'
                  : 'Create Account'}
            </p>
            <h2 className="mt-1.5 font-display text-[1.65rem] leading-[1.15] font-bold tracking-[-0.025em] text-white">
              {resetView
                ? 'Reset password'
                : authMode === 'login'
                  ? 'Welcome back'
                  : 'Join ThinkEbooks'}
            </h2>
            <p className="mt-1.5 text-[14px] leading-[1.55] text-[#9c96b0]">
              {resetView
                ? 'Enter your email address and we’ll send a reset link.'
                : authMode === 'login'
                  ? 'Log in to sync your wishlist and download library across devices.'
                  : 'Sign up to save guides to your wishlist and keep your downloads organized.'}
            </p>

            {/* Mode tabs */}
            {!resetView && (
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
            )}

            {/* Continue with Google */}
            {!resetView && (
              <>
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
              </>
            )}

            <form onSubmit={handleSubmit} className={`space-y-3.5 ${resetView ? 'mt-5' : ''}`}>
              {!resetView && authMode === 'signup' && (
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
                      autoComplete="name"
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
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#0b0913] pl-10 pr-4 text-[14px] text-white placeholder-[#6b6580] outline-none transition-colors focus:border-[#b9a5ff]/60"
                  />
                </div>
              </div>

              {!resetView && (
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="auth-password"
                      className="text-[12.5px] font-medium text-[#d8d3e8]"
                    >
                      Password
                    </label>
                    {authMode === 'login' && (
                      <button
                        type="button"
                        onClick={() => {
                          setResetView(true);
                          setErrorInfo(null);
                          setSuccessMessage('');
                        }}
                        className="cursor-pointer text-[12px] font-medium text-[#b9a5ff] hover:text-[#d4c7ff]"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7d7794]"
                      aria-hidden="true"
                    />
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={6}
                      autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}
                      placeholder="At least 6 characters"
                      className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#0b0913] pl-10 pr-11 text-[14px] text-white placeholder-[#6b6580] outline-none transition-colors focus:border-[#b9a5ff]/60"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#7d7794] transition-colors hover:text-white"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting !== null}
                className="mt-2 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#b9a5ff] px-5 py-2.5 text-[14.5px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cabaff] disabled:cursor-not-allowed disabled:opacity-65"
              >
                {submitting === 'email' || submitting === 'reset' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>
                      {resetView
                        ? 'Sending link…'
                        : authMode === 'login'
                          ? 'Logging in…'
                          : 'Creating account…'}
                    </span>
                  </>
                ) : (
                  <>
                    <span>
                      {resetView
                        ? 'Send reset link'
                        : authMode === 'login'
                          ? 'Log in'
                          : 'Create account'}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>

            {successMessage && (
              <div
                role="status"
                aria-live="polite"
                className="mt-4 space-y-2.5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3.5 text-[12.5px] leading-[1.55] text-emerald-100"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300"
                    aria-hidden="true"
                  />
                  <span>{successMessage}</span>
                </div>
                {!resetView && authMode === 'signup' && (
                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-full cursor-pointer rounded-lg bg-emerald-400/20 px-3 py-1.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-emerald-400/30"
                  >
                    Continue to ThinkEbooks
                  </button>
                )}
              </div>
            )}

            {errorInfo && (
              <div
                role="alert"
                className="mt-4 space-y-2 rounded-xl border border-amber-300/30 bg-amber-500/10 p-3.5 text-[12.5px] leading-[1.55] text-amber-100"
              >
                <div className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                  <span>{errorInfo.message}</span>
                </div>
                {errorInfo.showConsoleLink && (
                  <a
                    href={FIREBASE_AUTH_PROVIDERS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#cbbaff] hover:underline"
                  >
                    <span>Open Firebase Console</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}

            <p className="mt-5 text-center text-[13px] text-[#9c96b0]">
              {resetView ? (
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="cursor-pointer font-semibold text-[#b9a5ff] hover:text-[#d1c3ff]"
                >
                  Back to Log in
                </button>
              ) : (
                <>
                  {authMode === 'login' ? "Don't have an account? " : 'Already have an account? '}
                  <button
                    type="button"
                    onClick={() => switchMode(authMode === 'login' ? 'signup' : 'login')}
                    className="cursor-pointer font-semibold text-[#b9a5ff] hover:text-[#d1c3ff]"
                  >
                    {authMode === 'login' ? 'Sign up' : 'Log in'}
                  </button>
                </>
              )}
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
