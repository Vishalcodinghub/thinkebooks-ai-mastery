'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heart, LogOut, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EBOOKS } from '@/lib/ebooks';
import { useAuth } from './AuthContext';
import { BrandMark } from './BrandMark';
import { useCart } from './CartProvider';
import { ThemeToggle } from './ThemeProvider';
import { useWishlist } from './WishlistProvider';

export function SiteHeader() {
  const router = useRouter();
  const { itemCount, openCart } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, displayName, openAuth, logOut } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const searchContainerRef = useRef<HTMLDivElement | null>(null);

  const matches = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return EBOOKS;
    return EBOOKS.filter(
      (book) =>
        book.title.toLowerCase().includes(trimmed) ||
        book.categoryLabel.toLowerCase().includes(trimmed) ||
        book.cardSummary.toLowerCase().includes(trimmed)
    );
  }, [query]);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setSearchOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSearchOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [searchOpen]);

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (matches.length > 0) {
      setSearchOpen(false);
      setQuery('');
      router.push(`/ebooks/${matches[0].slug}`);
    }
  };

  const firstName = displayName.split(' ')[0] || 'Account';

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#09080f]/88 backdrop-blur-md">
      <div className="mx-auto flex h-[70px] max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="inline-flex shrink-0 items-center whitespace-nowrap">
          <BrandMark />
        </Link>

        {/* Center nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          <Link
            href="/"
            className="shrink-0 whitespace-nowrap text-[14px] font-medium text-[#d8d3e8] transition-colors hover:text-[#b9a5ff]"
          >
            Discover
          </Link>
          <Link
            href="/#categories"
            className="shrink-0 whitespace-nowrap text-[14px] font-medium text-[#d8d3e8] transition-colors hover:text-[#b9a5ff]"
          >
            Categories
          </Link>
          <Link
            href="/#bestsellers"
            className="shrink-0 whitespace-nowrap text-[14px] font-medium text-[#d8d3e8] transition-colors hover:text-[#b9a5ff]"
          >
            Bestsellers
          </Link>
          <Link
            href="/library"
            className="shrink-0 whitespace-nowrap text-[14px] font-medium text-[#d8d3e8] transition-colors hover:text-[#b9a5ff]"
          >
            Library
          </Link>
        </nav>

        {/* Right actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* Desktop search dropdown */}
          <div ref={searchContainerRef} className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search eBooks"
              className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-white/[0.1] bg-[#12101c] px-3 text-[13px] text-[#9c96b0] transition-colors hover:border-[#b9a5ff]/40 hover:text-white"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden lg:inline">Search eBooks</span>
            </button>

            <AnimatePresence>
              {searchOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 top-[calc(100%+10px)] z-50 w-[300px] overflow-hidden rounded-2xl border border-white/[0.1] bg-[#12101c] p-3 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.85)]"
                >
                  <form onSubmit={handleSearchSubmit} className="relative">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7d7794]"
                      aria-hidden="true"
                    />
                    <input
                      ref={searchInputRef}
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search AI, Claude, students…"
                      className="h-10 w-full rounded-xl border border-white/[0.1] bg-[#0b0913] pl-9 pr-3 text-[13.5px] text-white placeholder-[#6b6580] outline-none focus:border-[#b9a5ff]/60"
                    />
                  </form>
                  <ul className="mt-2.5 space-y-1">
                    {matches.length === 0 ? (
                      <li className="px-3 py-3 text-[13px] text-[#9c96b0]">
                        No matching guides found.
                      </li>
                    ) : (
                      matches.map((book) => (
                        <li key={book.slug}>
                          <Link
                            href={`/ebooks/${book.slug}`}
                            onClick={() => {
                              setSearchOpen(false);
                              setQuery('');
                            }}
                            className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-white/[0.06]"
                          >
                            <span className="truncate text-[13.5px] font-medium text-white">
                              {book.title}
                            </span>
                            <span className="shrink-0 text-[12.5px] font-semibold text-[#b9a5ff] tabular-nums">
                              ₹{book.priceInr}
                            </span>
                          </Link>
                        </li>
                      ))
                    )}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Wishlist link */}
          <Link
            href="/wishlist"
            aria-label={`Wishlist (${wishlistCount})`}
            className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#12101c] text-[#d8d3e8] transition-colors hover:border-[#b9a5ff]/45 hover:text-[#b9a5ff]"
          >
            <Heart className="h-4 w-4" aria-hidden="true" />
            {wishlistCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 inline-flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[#b9a5ff] px-1 text-[10px] font-extrabold text-[#0b0914] tabular-nums">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart button */}
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart (${itemCount})`}
            className="relative inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/[0.1] bg-[#12101c] text-[#d8d3e8] transition-colors hover:border-[#b9a5ff]/45 hover:text-[#b9a5ff]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            {itemCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 inline-flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[#b9a5ff] px-1 text-[10px] font-extrabold text-[#0b0914] tabular-nums">
                {itemCount}
              </span>
            )}
          </button>

          {/* Signed-in account or Log in button with Light/Dark toggle right beside it */}
          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/library"
                className="inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#b9a5ff]/35 bg-[#b9a5ff]/10 px-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#b9a5ff]/20"
              >
                <User className="h-3.5 w-3.5 text-[#b9a5ff]" aria-hidden="true" />
                <span className="max-w-[96px] truncate">{firstName}</span>
              </Link>
              <button
                type="button"
                onClick={() => void logOut()}
                aria-label="Sign out"
                title="Sign out"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/[0.1] bg-[#12101c] text-[#9c96b0] transition-colors hover:border-white/[0.25] hover:text-white"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
              </button>
              <ThemeToggle />
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                onClick={() => openAuth('login')}
                className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-white/[0.14] bg-transparent px-3.5 text-[13.5px] font-semibold text-white transition-colors hover:border-[#b9a5ff]/60 hover:text-[#b9a5ff]"
              >
                Log in
              </button>
              <ThemeToggle />
            </div>
          )}

          {/* Mobile theme toggle */}
          <ThemeToggle className="sm:hidden" />

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/[0.1] bg-[#12101c] text-white md:hidden"
          >
            {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#0d0b15] md:hidden"
          >
            <div className="space-y-1 px-5 py-4">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-[15px] font-medium text-[#e5e0f4] hover:bg-white/[0.05]"
              >
                Discover
              </Link>
              <Link
                href="/#categories"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-[15px] font-medium text-[#e5e0f4] hover:bg-white/[0.05]"
              >
                Categories
              </Link>
              <Link
                href="/#bestsellers"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-[15px] font-medium text-[#e5e0f4] hover:bg-white/[0.05]"
              >
                Bestsellers
              </Link>
              <Link
                href="/wishlist"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-[15px] font-medium text-[#e5e0f4] hover:bg-white/[0.05]"
              >
                Wishlist ({wishlistCount})
              </Link>
              <Link
                href="/cart"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-[15px] font-medium text-[#e5e0f4] hover:bg-white/[0.05]"
              >
                Shopping Cart ({itemCount})
              </Link>
              <Link
                href="/library"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-[15px] font-medium text-[#e5e0f4] hover:bg-white/[0.05]"
              >
                Library
              </Link>
              <div className="px-3 pt-1">
                <ThemeToggle showLabel className="w-full justify-start" />
              </div>

              {user ? (
                <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-3">
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-semibold text-white">
                      {user.displayName || firstName}
                    </p>
                    <p className="truncate text-[12px] text-[#8b859e]">{user.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      void logOut();
                    }}
                    className="h-9 shrink-0 cursor-pointer rounded-lg border border-white/[0.14] px-3.5 text-[13px] font-semibold text-white"
                  >
                    Sign out
                  </button>
                </div>
              ) : (
                <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-white/[0.08] pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      openAuth('login');
                    }}
                    className="h-10 cursor-pointer rounded-xl border border-white/[0.14] text-[13.5px] font-semibold text-white"
                  >
                    Log in
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      openAuth('signup');
                    }}
                    className="h-10 cursor-pointer rounded-xl bg-[#b9a5ff] text-[13.5px] font-semibold text-[#0b0914]"
                  >
                    Sign up
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
