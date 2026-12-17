'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_ASSETS } from '@/lib/catalog';
import { SafeImage } from './SafeImage';
import { useStore } from './StoreProvider';
import { MenuDrawer } from './MenuDrawer';
import { CartDrawer } from './CartDrawer';

export function StoreHeader({ showAnnouncement = true }: { showAnnouncement?: boolean }) {
  const { products, bagCount, setIsMenuOpen, setIsCartOpen, formatPrice } = useStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [signedIn, setSignedIn] = useState(false);
  const [firstName, setFirstName] = useState('');
  useEffect(() => {
    const read = () => {
      const jar = document.cookie.split('; ');
      setSignedIn(jar.some((c) => c.startsWith('ga_in=')));
      const n = jar.find((c) => c.startsWith('ga_name='))?.slice(8) ?? '';
      try {
        setFirstName(decodeURIComponent(n));
      } catch {
        setFirstName('');
      }
    };
    read();
    window.addEventListener('ga:session', read);
    return () => window.removeEventListener('ga:session', read);
  }, []);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [query, products]);

  return (
    <>
      {showAnnouncement && (
        <div className="bg-forest-deep text-butter-yellow py-2 px-4 text-center">
          <p className="font-body text-xs font-semibold tracking-wide">
            Free shipping on prepaid orders • The Bloom Avenue Drop is live
          </p>
        </div>
      )}

      <header className="sticky top-0 z-30 bg-brand-green">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open navigation menu"
              className="w-10 h-10 rounded-full bg-butter-yellow text-forest-ink flex items-center justify-center hover:bg-blush-tint transition-colors duration-150 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search jewellery"
              aria-expanded={searchOpen}
              className="w-10 h-10 rounded-full bg-butter-yellow text-forest-ink flex items-center justify-center hover:bg-blush-tint transition-colors duration-150 cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          <Link
            href="/"
            aria-label="Gaurgem Jewellery Home"
            className="inline-flex items-center justify-center bg-blush-tint rounded-full px-3.5 py-1 shadow-sm"
          >
            <SafeImage
              src={BRAND_ASSETS.logo}
              alt="Gaurgem Jewellery logo"
              fallbackLabel="Gaurgem"
              className="h-8 md:h-9 w-auto object-contain rounded-full"
            />
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/profile"
              aria-label={signedIn ? 'Your account' : 'Sign in'}
              className="sm:hidden w-10 h-10 rounded-full bg-butter-yellow text-forest-ink flex items-center justify-center hover:bg-blush-tint transition-colors duration-150"
            >
              <User className="w-5 h-5" />
            </Link>
            <Link
              href="/profile"
              className="hidden sm:inline-flex h-10 px-4 rounded-full bg-butter-yellow text-forest-ink items-center font-label text-sm font-semibold hover:bg-blush-tint transition-colors duration-150 -ml-1"
            >
              {signedIn ? (firstName ? `Hi, ${firstName}` : 'Account') : 'Sign in'}
            </Link>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open shopping bag"
              className="relative w-10 h-10 rounded-full bg-butter-yellow text-forest-ink flex items-center justify-center hover:bg-blush-tint transition-colors duration-150 cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              <span
                role="status"
                className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-light-tertiary text-light-on-tertiary tabular-nums font-label text-[11px] font-medium"
              >
                {bagCount}
              </span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16 }}
              className="bg-blush-tint px-4 py-3 border-b border-light-outline-variant/40"
            >
              <div className="max-w-2xl mx-auto">
                <div className="flex items-center gap-2">
                  <Search className="w-5 h-5 text-forest-ink shrink-0" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    autoFocus
                    placeholder="Search earrings, bracelets, necklaces, rings..."
                    className="w-full rounded-none bg-cream-paper px-4 py-2 text-sm text-forest-ink placeholder:text-light-outline border border-light-outline-variant/50 focus:border-coral-red focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setQuery('');
                    }}
                    aria-label="Close search"
                    className="w-9 h-9 text-forest-ink flex items-center justify-center hover:opacity-70 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {query.trim().length > 0 && (
                  <div className="mt-2 bg-cream-paper rounded-md p-2 flex flex-col gap-1 shadow-sm">
                    {filteredProducts.length === 0 ? (
                      <p className="px-3 py-2 text-xs text-light-on-surface-variant">
                        No pieces matched &ldquo;{query}&rdquo;. Try earrings, bracelets, necklaces, or rings.
                      </p>
                    ) : (
                      filteredProducts.map((product) => (
                        <Link
                          key={product.id}
                          href={`/products/${product.handle}`}
                          onClick={() => {
                            setSearchOpen(false);
                            setQuery('');
                          }}
                          className="flex items-center gap-3 p-2 rounded hover:bg-butter-yellow transition-colors"
                        >
                          <SafeImage
                            src={product.images[0].url}
                            alt={product.title}
                            className="w-10 h-12 object-cover rounded shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-headline text-sm font-semibold text-forest-ink truncate">
                              {product.title}
                            </p>
                            <p className="font-body text-xs text-light-on-surface-variant capitalize">
                              {product.categoryLabel}
                            </p>
                          </div>
                          <span className="font-body text-xs font-semibold text-forest-deep tabular-nums shrink-0">
                            {formatPrice(product.priceInr)}
                          </span>
                        </Link>
                      ))
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MenuDrawer />
      <CartDrawer />
    </>
  );
}
