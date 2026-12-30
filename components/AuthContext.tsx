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

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  profileReady: boolean;
  isAuthOpen: boolean;
  authMode: AuthMode;
  openAuth: (mode?: AuthMode) => void;
  closeAuth: () => void;
  setAuthMode: (mode: AuthMode) => void;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (name: string, email: string, password: string) => Promise<void>;
  resendVerificationEmail: () => Promise<void>;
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
  const [authReady, setAuthReady] = useState(false);
  const [profileReady, setProfileReady] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      setProfileReady(false);
      if (nextUser && nextUser.emailVerified) {
        void syncUserProfile(nextUser)
          .then(() => setProfileReady(true))
          .catch((err) => {
            console.error('Failed to sync profile:', err);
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
    await syncUserProfile(credential.user);
    setProfileReady(true);
    setIsAuthOpen(false);
  }, []);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
    if (credential.user.emailVerified) {
      await syncUserProfile(credential.user);
      setProfileReady(true);
    }
    setIsAuthOpen(false);
  }, []);

  const signUpWithEmail = useCallback(
    async (name: string, email: string, password: string) => {
      const cleanName = name.trim().slice(0, 100);
      const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      if (cleanName) {
        await updateProfile(credential.user, { displayName: cleanName });
      }
      await sendEmailVerification(credential.user);
      setIsAuthOpen(false);
    },
    []
  );

  const resendVerificationEmail = useCallback(async () => {
    if (auth.currentUser && !auth.currentUser.emailVerified) {
      await sendEmailVerification(auth.currentUser);
    }
  }, []);

  const logOut = useCallback(async () => {
    setProfileReady(false);
    await signOut(auth);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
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
      resendVerificationEmail,
      logOut,
    }),
    [
      user,
      authReady,
      profileReady,
      isAuthOpen,
      authMode,
      openAuth,
      closeAuth,
      signInWithGoogle,
      signInWithEmail,
      signUpWithEmail,
      resendVerificationEmail,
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
