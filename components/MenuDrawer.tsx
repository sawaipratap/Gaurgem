'use client';

import React from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_ASSETS } from '@/lib/catalog';
import { SafeImage } from './SafeImage';
import { useStore } from './StoreProvider';

export function MenuDrawer() {
  const { isMenuOpen, setIsMenuOpen } = useStore();

  const close = () => setIsMenuOpen(false);

  return (
    <AnimatePresence>
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-forest-ink/50 flex"
          onClick={close}
        >
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Navigation menu"
            className="relative overflow-hidden w-80 max-w-[85vw] min-h-screen max-h-screen overflow-y-auto bg-blush-tint p-6 flex flex-col justify-between shadow-xl"
          >
            <SafeImage
              src={BRAND_ASSETS.flowerSticker}
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute -top-6 -right-8 w-32 h-32 object-contain mix-blend-multiply opacity-15 rotate-12"
            />
            <SafeImage
              src={BRAND_ASSETS.flowerSticker}
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute bottom-12 -left-8 w-28 h-28 object-contain mix-blend-multiply opacity-15 -rotate-12"
            />

            <div className="relative z-10 flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <span className="font-headline text-2xl font-semibold text-forest-ink">Explore</span>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close menu"
                  className="w-9 h-9 rounded-full bg-cream-paper text-forest-ink flex items-center justify-center hover:bg-butter-yellow transition-colors focus-visible:outline-2 focus-visible:outline-forest-ink cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-2 font-headline text-base font-semibold text-forest-ink">
                <Link href="/profile" onClick={close} className="py-1 hover:text-light-tertiary transition-colors">
                  My Account
                </Link>
                <div className="flex flex-col gap-1 py-1">
                  <Link href="/#bloom-collection" onClick={close} className="hover:text-light-tertiary transition-colors">
                    Shop All Gems
                  </Link>
                  <div className="pl-4 flex flex-col gap-1 font-body text-sm font-normal text-light-on-surface-variant">
                    <Link href="/products/petal-drop-gold-hoops" onClick={close} className="py-0.5 hover:text-forest-ink transition-colors">
                      Earrings
                    </Link>
                    <Link href="/products/sunburst-pink-signet" onClick={close} className="py-0.5 hover:text-forest-ink transition-colors">
                      Rings
                    </Link>
                    <Link href="/products/daydream-charm-necklace" onClick={close} className="py-0.5 hover:text-forest-ink transition-colors">
                      Necklace
                    </Link>
                    <Link href="/products/cherry-pearl-bracelet" onClick={close} className="py-0.5 hover:text-forest-ink transition-colors">
                      Bracelets
                    </Link>
                  </div>
                </div>
                <Link href="/products/golden-hour-trio-bundle" onClick={close} className="py-1 hover:text-light-tertiary transition-colors">
                  Gift Box
                </Link>
                <Link href="/profile#wishlist" onClick={close} className="py-1 hover:text-light-tertiary transition-colors">
                  Wishlist
                </Link>
                <Link href="/profile#orders" onClick={close} className="py-1 hover:text-light-tertiary transition-colors">
                  My Orders
                </Link>
                <Link href="/settings#privacy" onClick={close} className="py-1 hover:text-light-tertiary transition-colors">
                  My Refund
                </Link>
                <Link href="/#review-form" onClick={close} className="py-1 hover:text-light-tertiary transition-colors">
                  Contact Us
                </Link>
                <Link href="/settings" onClick={close} className="py-1 hover:text-light-tertiary transition-colors">
                  Settings
                </Link>
                <Link href="/settings#privacy" onClick={close} className="py-1 hover:text-light-tertiary transition-colors">
                  Terms &amp; Policies
                </Link>
              </nav>
            </div>

            <div className="relative z-10 flex items-center gap-2 pt-6">
              <SafeImage
                src={BRAND_ASSETS.flowerSticker}
                alt=""
                className="w-7 h-7 object-contain mix-blend-multiply shrink-0"
              />
              <span className="font-body text-xs font-semibold text-forest-deep">
                Made with love in small batches
              </span>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
