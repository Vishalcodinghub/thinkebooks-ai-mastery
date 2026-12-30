'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { auth, db, googleProvider } from '@/lib/firebase';
import { handleFirestoreError, OperationType } from '@/lib/firestoreErrors';

export type AuthMode = 'login' | 'signup';

interface SignUpResult {
  verificationSent: boolean;
}

interface AuthContextValue {
  user: User | null;
  displayName: string;
  authReady: boolean;
  profileReady: boolean;
  isAuthOpen: boolean;
  authMode: AuthMode;
  openAuth: (mode?: AuthMode) => void;
  closeAuth: () => void;
  setAuthMode: (mode: AuthMode) => void;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (name: string, email: string, password: string) => Promise<SignUpResult>;
  sendPasswordReset: (email: string) => Promise<void>;
  resendVerificationEmail: () => Promise<void>;
  reloadUser: () => Promise<boolean>;
  logOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function sanitizeDisplayName(raw: string | null | undefined, email: string | null): string {
  const candidate = (raw || '').trim();
  if (candidate.length > 0) return candidate.slice(0, 100);
  const fromEmail = (email || '').split('@')[0]?.trim() || 'Reader';
  return fromEmail.slice(0, 100) || 'Reader';
}

function sanitizeEmail(raw: string | null | undefined): string {
  const trimmed = (raw || '').trim().slice(0, 150);
  return trimmed.length >= 3 ? trimmed : 'reader@example.com';
}

function sanitizePhotoURL(raw: string | null | undefined): string {
  return (raw || '').trim().slice(0, 500);
}

async function syncUserProfile(user: User, preferredName?: string): Promise<void> {
  if (!user.emailVerified) return;
  const userPath = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  const displayName = sanitizeDisplayName(preferredName ?? user.displayName, user.email);
  const email = sanitizeEmail(user.email);
  const photoURL = sanitizePhotoURL(user.photoURL);

  try {
    // Ensure the fresh Firebase ID token is attached before the Firestore write
    await user.getIdToken();
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        ownerId: user.uid,
        displayName,
        email,
        photoURL,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      const existing = snap.data();
      if (
        existing.displayName !== displayName ||
        existing.email !== email ||
        existing.photoURL !== photoURL
      ) {
        await updateDoc(ref, {
          displayName,
          email,
          photoURL,
          updatedAt: serverTimestamp(),
        });
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [displayNameOverride, setDisplayNameOverride] = useState<string>('');
  const [authReady, setAuthReady] = useState(false);
  const [profileReady, setProfileReady] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      setProfileReady(false);
      if (!nextUser) {
        setDisplayNameOverride('');
        return;
      }
      if (nextUser.emailVerified) {
        void syncUserProfile(nextUser)
          .then(() => setProfileReady(true))
          .catch((err) => {
            console.error('Background profile sync warning:', err);
          });
      }
    });
    return unsubscribe;
  }, []);

  const openAuth = useCallback((mode: AuthMode = 'login') => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  }, []);

  const closeAuth = useCallback(() => {
    setIsAuthOpen(false);
  }, []);

  const signInWithGoogle = useCallback(async () => {
    const credential = await signInWithPopup(auth, googleProvider);
    setUser(credential.user);
    setDisplayNameOverride('');
    setIsAuthOpen(false);
    // Sync Firestore profile in the background so transient rule/network delays never block login
    void syncUserProfile(credential.user)
      .then(() => setProfileReady(true))
      .catch((err) => console.error('Profile sync after Google sign-in:', err));
  }, []);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
    setUser(credential.user);
    setDisplayNameOverride('');
    setIsAuthOpen(false);
    if (credential.user.emailVerified) {
      void syncUserProfile(credential.user)
        .then(() => setProfileReady(true))
        .catch((err) => console.error('Profile sync after email sign-in:', err));
    }
  }, []);

  const signUpWithEmail = useCallback(
    async (name: string, email: string, password: string): Promise<SignUpResult> => {
      const cleanName = name.trim().slice(0, 100);
      const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      if (cleanName) {
        try {
          await updateProfile(credential.user, { displayName: cleanName });
          setDisplayNameOverride(cleanName);
        } catch (profileErr) {
          console.error('Display name update warning:', profileErr);
        }
      }
      setUser(credential.user);

      let verificationSent = false;
      try {
        await sendEmailVerification(credential.user);
        verificationSent = true;
      } catch (verifyErr) {
        console.error('Verification email warning:', verifyErr);
      }

      return { verificationSent };
    },
    []
  );

  const sendPasswordReset = useCallback(async (email: string) => {
    await sendPasswordResetEmail(auth, email.trim());
  }, []);

  const resendVerificationEmail = useCallback(async () => {
    if (auth.currentUser && !auth.currentUser.emailVerified) {
      await sendEmailVerification(auth.currentUser);
    }
  }, []);

  const reloadUser = useCallback(async (): Promise<boolean> => {
    if (!auth.currentUser) return false;
    await auth.currentUser.reload();
    await auth.currentUser.getIdToken(true);
    const refreshed = auth.currentUser;
    setUser(refreshed);
    if (refreshed.emailVerified) {
      try {
        await syncUserProfile(refreshed);
        setProfileReady(true);
      } catch (err) {
        console.error('Profile sync after reload:', err);
      }
      return true;
    }
    return false;
  }, []);

  const logOut = useCallback(async () => {
    setProfileReady(false);
    setDisplayNameOverride('');
    await signOut(auth);
  }, []);

  const displayName = useMemo(() => {
    if (!user) return '';
    return sanitizeDisplayName(displayNameOverride || user.displayName, user.email);
  }, [user, displayNameOverride]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      displayName,
      authReady,
      profileReady,
      isAuthOpen,
      authMode,
      openAuth,
      closeAuth,
      setAuthMode,
      signInWithGoogle,
      signInWithEmail,
      signUpWithEmail,
      sendPasswordReset,
      resendVerificationEmail,
      reloadUser,
      logOut,
    }),
    [
      user,
      displayName,
      authReady,
      profileReady,
      isAuthOpen,
      authMode,
      openAuth,
      closeAuth,
      signInWithGoogle,
      signInWithEmail,
      signUpWithEmail,
      sendPasswordReset,
      resendVerificationEmail,
      reloadUser,
      logOut,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
