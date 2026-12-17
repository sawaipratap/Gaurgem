'use client';

import React from 'react';
import Link from 'next/link';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_ASSETS } from '@/lib/catalog';
import { SafeImage } from './SafeImage';
import { useStore } from './StoreProvider';

const FREE_SHIPPING_THRESHOLD_INR = 1500;

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    cartSubtotalInr,
    updateCartQuantity,
    removeFromCart,
    formatPrice,
  } = useStore();

  const close = () => setIsCartOpen(false);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD_INR - cartSubtotalInr);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-forest-ink/50 flex justify-end"
          onClick={close}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Shopping bag"
            className="w-96 max-w-[92vw] min-h-screen max-h-screen overflow-y-auto bg-cream-paper p-6 flex flex-col justify-between shadow-xl"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant/40">
                <div className="flex items-center gap-2">
                  <h2 className="font-headline text-2xl font-semibold text-forest-ink">Your Bag</h2>
                  <SafeImage
                    src={BRAND_ASSETS.flowerSticker}
                    alt=""
                    className="w-6 h-6 object-contain mix-blend-multiply"
                  />
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close shopping bag"
                  className="w-9 h-9 rounded-full bg-butter-yellow text-forest-ink flex items-center justify-center hover:bg-blush-tint transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="rounded bg-butter-yellow px-3 py-2 text-xs font-semibold text-forest-ink">
                {cart.length === 0
                  ? 'Add a keepsake to unlock Free Prepaid Shipping!'
                  : remainingForFreeShipping === 0
                    ? 'You unlocked Free Prepaid Shipping!'
                    : `Add ${formatPrice(remainingForFreeShipping)} more for Free Prepaid Shipping!`}
              </div>

              {cart.length === 0 ? (
                <div className="py-10 text-center flex flex-col items-center gap-3">
                  <p className="font-body text-sm text-light-on-surface-variant">
                    Your keepsake bag is currently empty.
                  </p>
                  <Link
                    href="/#bloom-collection"
                    onClick={close}
                    className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-forest-deep transition-colors"
                  >
                    Explore Jewellery
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {cart.map((item) => (
                    <div
                      key={`${item.handle}-${item.variantLabel}`}
                      className="flex items-center gap-3 p-2.5 rounded-md bg-light-surface-container-low/50"
                    >
                      <Link href={`/products/${item.handle}`} onClick={close} className="shrink-0">
                        <SafeImage
                          src={item.image}
                          alt={item.title}
                          className="w-16 h-20 object-cover rounded"
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/products/${item.handle}`}
                            onClick={close}
                            className="font-headline text-sm font-semibold text-forest-ink hover:underline truncate"
                          >
                            {item.title}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.handle, item.variantLabel)}
                            aria-label={`Remove ${item.title}`}
                            className="text-light-outline hover:text-light-tertiary transition-colors shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="font-body text-xs text-light-on-surface-variant truncate">
                          {item.variantLabel}
                        </p>
                        <div className="flex items-center justify-between pt-2">
                          <div className="inline-flex items-center rounded-full bg-butter-yellow text-forest-ink border border-light-outline-variant">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() =>
                                updateCartQuantity(item.handle, item.variantLabel, item.quantity - 1)
                              }
                              className="w-7 h-7 flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-6 text-center font-label text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() =>
                                updateCartQuantity(item.handle, item.variantLabel, item.quantity + 1)
                              }
                              className="w-7 h-7 flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="font-body text-sm font-semibold text-forest-ink tabular-nums">
                            {formatPrice(item.unitPriceInr * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="flex flex-col gap-2.5 pt-4 border-t border-light-outline-variant/40">
                <div className="flex items-center justify-between font-headline text-lg font-semibold text-forest-ink tabular-nums">
                  <span>Subtotal</span>
                  <span>{formatPrice(cartSubtotalInr)}</span>
                </div>
                <Link
                  href="/checkout"
                  onClick={close}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-forest-deep transition-colors"
                >
                  Proceed to Checkout
                </Link>
                <Link
                  href="/bag"
                  onClick={close}
                  className="w-full text-center font-label text-xs font-semibold text-forest-deep underline py-1 hover:text-forest-ink"
                >
                  View Full Bag
                </Link>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
