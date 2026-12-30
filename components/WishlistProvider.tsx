'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { EBOOKS, type EbookProduct } from '@/lib/ebooks';
import { db } from '@/lib/firebase';
import { handleFirestoreError, OperationType } from '@/lib/firestoreErrors';
import { useAuth } from './AuthContext';

const WISHLIST_STORAGE_KEY = 'thinkebooks_wishlist_slugs_v1';
const WISHLIST_EVENT_NAME = 'thinkebooks-wishlist-change';
const EMPTY_SLUGS: string[] = [];

interface WishlistContextValue {
  slugs: string[];
  items: EbookProduct[];
  wishlistCount: number;
  addToWishlist: (slug: string) => void;
  removeFromWishlist: (slug: string) => void;
  toggleWishlist: (slug: string) => void;
  hasWishlisted: (slug: string) => boolean;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

const VALID_SLUGS = new Set(EBOOKS.map((book) => book.slug));

let cachedRaw: string | null = null;
let cachedSlugs: string[] = EMPTY_SLUGS;

function parseSlugs(raw: string | null): string[] {
  if (!raw) return EMPTY_SLUGS;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY_SLUGS;
    const cleaned: string[] = [];
    for (const item of parsed) {
      if (typeof item === 'string' && VALID_SLUGS.has(item) && !cleaned.includes(item)) {
        cleaned.push(item);
      }
    }
    return cleaned.length > 0 ? cleaned : EMPTY_SLUGS;
  } catch {
    return EMPTY_SLUGS;
  }
}

function getClientSnapshot(): string[] {
  if (typeof window === 'undefined') return EMPTY_SLUGS;
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedSlugs = parseSlugs(raw);
    }
    return cachedSlugs;
  } catch {
    return EMPTY_SLUGS;
  }
}

function getServerSnapshot(): string[] {
  return EMPTY_SLUGS;
}

function subscribeWishlistStore(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === WISHLIST_STORAGE_KEY) {
      callback();
    }
  };
  const handleCustom = () => callback();

  window.addEventListener('storage', handleStorage);
  window.addEventListener(WISHLIST_EVENT_NAME, handleCustom);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(WISHLIST_EVENT_NAME, handleCustom);
  };
}

function writeWishlistSlugs(nextSlugs: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    const serialized = JSON.stringify(nextSlugs);
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedSlugs = nextSlugs.length > 0 ? nextSlugs : EMPTY_SLUGS;
  } catch {
    cachedSlugs = nextSlugs.length > 0 ? nextSlugs : EMPTY_SLUGS;
  }
  window.dispatchEvent(new Event(WISHLIST_EVENT_NAME));
}

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { user, authReady, profileReady } = useAuth();
  const uid = user?.uid ?? '';
  const isVerified = Boolean(user?.emailVerified);
  const canSyncCloud = authReady && profileReady && Boolean(uid) && isVerified;

  const slugs = useSyncExternalStore(
    subscribeWishlistStore,
    getClientSnapshot,
    getServerSnapshot
  );

  // Sync wishlist with Firestore when authenticated, verified, and parent profile exists
  useEffect(() => {
    if (!canSyncCloud) return;
    let cancelled = false;
    const wishlistPath = `users/${uid}/wishlist`;

    const syncFromCloud = async () => {
      try {
        const q = query(
          collection(db, 'users', uid, 'wishlist'),
          where('ownerId', '==', uid),
          limit(50)
        );
        const snap = await getDocs(q);
        if (cancelled) return;

        const cloudSlugs: string[] = [];
        for (const docSnap of snap.docs) {
          const data = docSnap.data();
          if (
            typeof data.slug === 'string' &&
            VALID_SLUGS.has(data.slug) &&
            !cloudSlugs.includes(data.slug)
          ) {
            cloudSlugs.push(data.slug);
          }
        }

        const localSlugs = getClientSnapshot();
        const merged = Array.from(new Set([...cloudSlugs, ...localSlugs]));

        if (merged.length !== localSlugs.length || merged.some((s, i) => s !== localSlugs[i])) {
          writeWishlistSlugs(merged);
        }

        // Push any local-only slugs up to Firestore
        const toPush = localSlugs.filter((s) => !cloudSlugs.includes(s));
        for (const slug of toPush) {
          await setDoc(doc(db, 'users', uid, 'wishlist', slug), {
            ownerId: uid,
            slug,
            createdAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, wishlistPath);
      }
    };

    void syncFromCloud().catch((err) => console.error('Wishlist sync error:', err));
    return () => {
      cancelled = true;
    };
  }, [canSyncCloud, uid]);

  const items = useMemo(
    () =>
      slugs
        .map((slug) => EBOOKS.find((book) => book.slug === slug))
        .filter((book): book is EbookProduct => Boolean(book)),
    [slugs]
  );

  const persistAdd = useCallback(
    (slug: string) => {
      if (!canSyncCloud) return;
      const itemPath = `users/${uid}/wishlist/${slug}`;
      setDoc(doc(db, 'users', uid, 'wishlist', slug), {
        ownerId: uid,
        slug,
        createdAt: serverTimestamp(),
      }).catch((error) => handleFirestoreError(error, OperationType.CREATE, itemPath));
    },
    [canSyncCloud, uid]
  );

  const persistRemove = useCallback(
    (slug: string) => {
      if (!canSyncCloud) return;
      const itemPath = `users/${uid}/wishlist/${slug}`;
      deleteDoc(doc(db, 'users', uid, 'wishlist', slug)).catch((error) =>
        handleFirestoreError(error, OperationType.DELETE, itemPath)
      );
    },
    [canSyncCloud, uid]
  );

  const addToWishlist = useCallback(
    (slug: string) => {
      if (!VALID_SLUGS.has(slug)) return;
      const current = getClientSnapshot();
      if (!current.includes(slug)) {
        writeWishlistSlugs([...current, slug]);
        persistAdd(slug);
      }
    },
    [persistAdd]
  );

  const removeFromWishlist = useCallback(
    (slug: string) => {
      const current = getClientSnapshot();
      if (current.includes(slug)) {
        writeWishlistSlugs(current.filter((item) => item !== slug));
        persistRemove(slug);
      }
    },
    [persistRemove]
  );

  const toggleWishlist = useCallback(
    (slug: string) => {
      if (!VALID_SLUGS.has(slug)) return;
      const current = getClientSnapshot();
      if (current.includes(slug)) {
        writeWishlistSlugs(current.filter((item) => item !== slug));
        persistRemove(slug);
      } else {
        writeWishlistSlugs([...current, slug]);
        persistAdd(slug);
      }
    },
    [persistAdd, persistRemove]
  );

  const hasWishlisted = useCallback((slug: string) => slugs.includes(slug), [slugs]);

  const value = useMemo<WishlistContextValue>(
    () => ({
      slugs,
      items,
      wishlistCount: items.length,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      hasWishlisted,
    }),
    [slugs, items, addToWishlist, removeFromWishlist, toggleWishlist, hasWishlisted]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return ctx;
}
