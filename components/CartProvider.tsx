'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react';
import { EBOOKS, type EbookProduct } from '@/lib/ebooks';

const CART_STORAGE_KEY = 'thinkebooks_cart_slugs_v1';
const CART_EVENT_NAME = 'thinkebooks-cart-change';
const EMPTY_SLUGS: string[] = [];

interface CartContextValue {
  slugs: string[];
  items: EbookProduct[];
  itemCount: number;
  totalInr: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (slug: string, openDrawer?: boolean) => void;
  removeItem: (slug: string) => void;
  toggleItem: (slug: string) => void;
  clearCart: () => void;
  hasItem: (slug: string) => boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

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
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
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

function subscribeCartStore(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === CART_STORAGE_KEY) {
      callback();
    }
  };
  const handleCustom = () => callback();

  window.addEventListener('storage', handleStorage);
  window.addEventListener(CART_EVENT_NAME, handleCustom);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(CART_EVENT_NAME, handleCustom);
  };
}

function writeCartSlugs(nextSlugs: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    const serialized = JSON.stringify(nextSlugs);
    window.localStorage.setItem(CART_STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedSlugs = nextSlugs.length > 0 ? nextSlugs : EMPTY_SLUGS;
  } catch {
    cachedSlugs = nextSlugs.length > 0 ? nextSlugs : EMPTY_SLUGS;
  }
  window.dispatchEvent(new Event(CART_EVENT_NAME));
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const slugs = useSyncExternalStore(
    subscribeCartStore,
    getClientSnapshot,
    getServerSnapshot
  );
  const [isOpen, setIsOpen] = useState(false);

  const items = useMemo(
    () =>
      slugs
        .map((slug) => EBOOKS.find((book) => book.slug === slug))
        .filter((book): book is EbookProduct => Boolean(book)),
    [slugs]
  );

  const totalInr = useMemo(
    () => items.reduce((sum, book) => sum + book.priceInr, 0),
    [items]
  );

  const addItem = useCallback((slug: string, openDrawer = false) => {
    if (!VALID_SLUGS.has(slug)) return;
    const current = getClientSnapshot();
    if (!current.includes(slug)) {
      writeCartSlugs([...current, slug]);
    }
    if (openDrawer) {
      setIsOpen(true);
    }
  }, []);

  const removeItem = useCallback((slug: string) => {
    const current = getClientSnapshot();
    if (current.includes(slug)) {
      writeCartSlugs(current.filter((item) => item !== slug));
    }
  }, []);

  const toggleItem = useCallback((slug: string) => {
    if (!VALID_SLUGS.has(slug)) return;
    const current = getClientSnapshot();
    if (current.includes(slug)) {
      writeCartSlugs(current.filter((item) => item !== slug));
    } else {
      writeCartSlugs([...current, slug]);
    }
  }, []);

  const clearCart = useCallback(() => {
    writeCartSlugs([]);
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const hasItem = useCallback((slug: string) => slugs.includes(slug), [slugs]);

  const value = useMemo<CartContextValue>(
    () => ({
      slugs,
      items,
      itemCount: items.length,
      totalInr,
      isOpen,
      openCart,
      closeCart,
      addItem,
      removeItem,
      toggleItem,
      clearCart,
      hasItem,
    }),
    [
      slugs,
      items,
      totalInr,
      isOpen,
      openCart,
      closeCart,
      addItem,
      removeItem,
      toggleItem,
      clearCart,
      hasItem,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
