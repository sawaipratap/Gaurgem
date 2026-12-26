'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Lock, Minus, Plus, Trash2, Truck, User } from 'lucide-react';
import { BRAND_ASSETS } from '@/lib/catalog';
import { SafeImage } from './SafeImage';
import { useStore } from './StoreProvider';

const FREE_SHIPPING_THRESHOLD_INR = 1500;

export function ShoppingBagView() {
  const {
    cart,
    bagCount,
    cartSubtotalInr,
    giftNote,
    setGiftNote,
    updateCartQuantity,
    removeFromCart,
    formatPrice,
  } = useStore();

  const progressPct = Math.min(100, Math.round((cartSubtotalInr / FREE_SHIPPING_THRESHOLD_INR) * 100));
  const unlockedFreeShipping = cartSubtotalInr >= FREE_SHIPPING_THRESHOLD_INR;
  const shippingCostInr = cart.length === 0 || unlockedFreeShipping ? 0 : 99;
  const totalInr = cartSubtotalInr + shippingCostInr;

  return (
    <div className="bg-blush-tint text-forest-ink font-body antialiased min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 bg-brand-green">
        <div className="max-w-5xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-butter-yellow text-forest-ink font-label text-sm font-semibold hover:bg-blush-tint transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Shop</span>
          </Link>

          <Link href="/" className="bg-blush-tint rounded-full px-3.5 py-1 shadow-sm">
            <SafeImage
              src={BRAND_ASSETS.logo}
              alt="Gaurgem Jewellery"
              fallbackLabel="Gaurgem"
              className="h-7 w-auto object-contain rounded-full"
            />
          </Link>

          <Link
            href="/profile"
            aria-label="Profile"
            className="w-10 h-10 rounded-full bg-butter-yellow text-forest-ink flex items-center justify-center hover:bg-blush-tint transition-colors"
          >
            <User className="w-5 h-5" />
          </Link>
        </div>
      </header>

      <main className="relative overflow-hidden flex-1 max-w-5xl mx-auto w-full px-4 md:px-6 py-8 flex flex-col gap-6">
        <SafeImage
          src={BRAND_ASSETS.flowerSticker}
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-6 -right-10 w-40 h-40 object-contain mix-blend-multiply opacity-15 rotate-12"
        />
        <SafeImage
          src={BRAND_ASSETS.flowerSticker}
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-10 -left-10 w-36 h-36 object-contain mix-blend-multiply opacity-15 -rotate-12"
        />

        <div className="relative z-10 flex items-center justify-between gap-2">
          <h1 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-bold text-forest-deep">
            your keepsake bag
          </h1>
          <span className="font-label text-xs font-semibold bg-cream-paper border border-light-outline-variant px-3 py-1 rounded-full tabular-nums whitespace-nowrap shrink-0">
            {bagCount} {bagCount === 1 ? 'Item' : 'Items'}
          </span>
        </div>

        {/* Free Shipping Progress */}
        <div className="relative z-10 rounded-2xl bg-cream-paper p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2 font-body text-sm text-forest-ink">
            <span className="font-normal">
              {unlockedFreeShipping
                ? "You've unlocked free prepaid shipping + a free flower sticker!"
                : `Add ${formatPrice(FREE_SHIPPING_THRESHOLD_INR - cartSubtotalInr)} more to unlock free prepaid shipping + a free flower sticker!`}
            </span>
            <Truck className="w-5 h-5 text-light-tertiary shrink-0" />
          </div>
          <div className="w-full h-2.5 rounded-full bg-light-surface-container-high overflow-hidden">
            <div
              className="h-full bg-brand-green transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="relative z-10 rounded-2xl bg-cream-paper p-10 text-center flex flex-col items-center gap-4">
            <SafeImage
              src={BRAND_ASSETS.flowerSticker}
              alt=""
              className="w-12 h-12 object-contain mix-blend-multiply"
            />
            <h2 className="font-headline text-xl font-semibold text-forest-ink">
              Your bag is waiting for a little sunshine
            </h2>
            <p className="font-body text-sm text-light-on-surface-variant max-w-md">
              Explore our small-batch floral hoops, charm necklaces, bracelets, and signet rings.
            </p>
            <Link
              href="/#bloom-collection"
              className="px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-forest-deep transition-colors"
            >
              Browse The Bloom Avenue Drop
            </Link>
          </div>
        ) : (
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {/* Cart Items */}
            <div className="md:col-span-2 flex flex-col gap-4">
              {cart.map((item) => (
                <article
                  key={`${item.handle}-${item.variantLabel}`}
                  className="rounded-2xl bg-cream-paper p-4 flex gap-4 items-center"
                >
                  <Link href={`/products/${item.handle}`} className="shrink-0">
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-24 object-cover rounded-lg"
                    />
                  </Link>
                  <div className="flex-1 flex flex-col gap-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/products/${item.handle}`}
                        className="font-headline text-base font-semibold text-forest-ink hover:underline truncate"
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
                    <p className="font-body text-xs font-semibold text-light-on-surface-variant">
                      {item.variantLabel}
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <div className="inline-flex items-center rounded-full bg-butter-yellow text-forest-ink border border-light-outline-variant">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.handle, item.variantLabel, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="w-8 h-8 flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center font-label text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.handle, item.variantLabel, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="w-8 h-8 flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="font-body text-base font-semibold text-forest-ink tabular-nums">
                        {formatPrice(item.unitPriceInr * item.quantity)}
                      </span>
                    </div>
                  </div>
                </article>
              ))}

              {/* Gift Note */}
              <div className="rounded-2xl bg-cream-paper p-4 flex flex-col gap-1.5">
                <label
                  htmlFor="gift-note"
                  className="font-label text-xs font-semibold uppercase tracking-wider text-forest-deep"
                >
                  Add a handwritten gift note
                </label>
                <textarea
                  id="gift-note"
                  rows={2}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Write something sweet to tuck inside the parcel..."
                  className="w-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 text-sm text-forest-ink placeholder:text-light-outline focus:border-coral-red focus:outline-none"
                />
              </div>
            </div>

            {/* Summary Card */}
            <aside className="rounded-2xl bg-cream-paper p-5 flex flex-col gap-4 shadow-sm">
              <h2 className="font-headline text-2xl font-semibold text-forest-ink">
                Order Summary
              </h2>
              <div className="flex flex-col gap-2 font-body text-sm tabular-nums">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold">{formatPrice(cartSubtotalInr)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Prepaid Shipping</span>
                  <span className="text-forest-deep font-semibold">
                    {shippingCostInr === 0 ? 'FREE' : formatPrice(shippingCostInr)}
                  </span>
                </div>
                <div className="pt-2 border-t border-light-outline-variant/40 flex justify-between font-headline text-lg font-semibold text-forest-ink">
                  <span>Total</span>
                  <span>{formatPrice(totalInr)}</span>
                </div>
              </div>
              <Link
                href="/checkout"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-forest-deep transition-colors"
              >
                <Lock className="w-4 h-4" />
                <span>Proceed to Checkout</span>
              </Link>
            </aside>
          </div>
        )}
      </main>

      <footer className="bg-forest-deep text-cream-paper py-6 px-4 text-center">
        <p className="font-body text-xs font-semibold">
          © {new Date().getFullYear()} Gaurgem Jewellery • hello@gaurgem.in
        </p>
      </footer>
    </div>
  );
}
