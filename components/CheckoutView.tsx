'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Lock } from 'lucide-react';
import { BRAND_ASSETS } from '@/lib/catalog';
import { createShopifyCheckout } from '@/lib/checkout';
import { getShopifyConfig } from '@/lib/shopify';
import { SafeImage } from './SafeImage';
import { useStore } from './StoreProvider';

export function CheckoutView() {
  const router = useRouter();
  const connected = getShopifyConfig().isConnected;
  const { cart, cartSubtotalInr, giftNote, profile, placeOrder, formatPrice } = useStore();

  const [fullName, setFullName] = useState(profile.name);
  const [email, setEmail] = useState(connected ? '' : profile.email);
  const [street, setStreet] = useState(profile.street);
  const [city, setCity] = useState(profile.city);
  const [pinCode, setPinCode] = useState(profile.pinCode);
  const [shippingMethod, setShippingMethod] = useState<'express' | 'cod'>('express');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const discountInr = !connected && appliedPromo === 'BLOOM10' ? Math.round(cartSubtotalInr * 0.1) : 0;
  const shippingInr = connected ? 0 : shippingMethod === 'express' ? 0 : 99;
  const totalInr = Math.max(0, cartSubtotalInr - discountInr + shippingInr);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setPromoFeedback('Enter BLOOM10 for 10% off.');
      return;
    }
    if (connected) {
      // Real discount codes are validated by Shopify at checkout.
      setAppliedPromo(code);
      setPromoFeedback(`${code} will be applied at secure checkout.`);
    } else if (code === 'BLOOM10') {
      setAppliedPromo('BLOOM10');
      setPromoFeedback('BLOOM10 applied — 10% off your keepsakes!');
    } else {
      setAppliedPromo(null);
      setPromoFeedback('Invalid code. Try BLOOM10.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || submitting) return;
    setSubmitting(true);
    setCheckoutError(null);

    if (connected) {
      const result = await createShopifyCheckout({
        lines: cart.map((i) => ({ variantId: i.shopifyVariantId, quantity: i.quantity })),
        email,
        giftNote,
        promoCode: appliedPromo || undefined,
      });
      if (result.ok) {
        window.location.href = result.url;
      } else {
        setCheckoutError(result.error);
        setSubmitting(false);
      }
      return;
    }

    const createdOrder = placeOrder({
      name: fullName,
      email,
      street,
      city,
      pinCode,
      shippingMethod,
      paymentMethod,
      promoCode: appliedPromo || undefined,
      discountInr,
      shippingInr,
      totalInr,
    });
    router.push(`/order-confirmation?order=${encodeURIComponent(createdOrder.id)}`);
  };

  return (
    <div className="bg-blush-tint text-forest-ink font-body antialiased min-h-screen flex flex-col">
      <header className="bg-brand-green">
        <div className="max-w-5xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <Link
            href="/bag"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-butter-yellow text-forest-ink font-label text-sm font-semibold hover:bg-blush-tint transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Bag</span>
          </Link>

          <Link href="/" className="bg-blush-tint rounded-full px-3.5 py-1 shadow-sm">
            <SafeImage
              src={BRAND_ASSETS.logo}
              alt="Gaurgem Jewellery"
              fallbackLabel="Gaurgem"
              className="h-7 w-auto object-contain rounded-full"
            />
          </Link>

          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-butter-yellow text-forest-ink font-label text-xs font-semibold">
            <Lock className="w-3.5 h-3.5" />
            <span>Secure</span>
          </span>
        </div>
      </header>

      <main className="relative overflow-hidden flex-1 max-w-5xl mx-auto w-full px-4 md:px-6 py-8">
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
          className="pointer-events-none select-none absolute bottom-12 -left-10 w-36 h-36 object-contain mix-blend-multiply opacity-15 -rotate-12"
        />

        <div className="relative z-10 mb-6">
          <h1 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-bold text-forest-deep">
            checkout
          </h1>
        </div>

        {cart.length === 0 ? (
          <div className="relative z-10 rounded-2xl bg-cream-paper p-8 text-center flex flex-col items-center gap-4">
            <p className="font-body text-base text-forest-ink">
              Your bag is empty, so there is nothing to check out yet.
            </p>
            <Link
              href="/"
              className="px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-forest-deep transition-colors"
            >
              Return to Shop
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-start"
          >
            <div className="md:col-span-2 flex flex-col gap-6">
              {/* Contact & Shipping */}
              <section className="rounded-2xl bg-cream-paper p-5 flex flex-col gap-4">
                <h2 className="font-headline text-xl font-semibold text-forest-ink">
                  {connected ? 'Contact' : 'Contact & Delivery Address'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {!connected && (
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-xs font-semibold text-forest-deep">
                      Full Name
                    </span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2.5 text-sm focus:border-coral-red focus:outline-none"
                    />
                  </label>
                  )}
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-xs font-semibold text-forest-deep">
                      Email
                    </span>
                    <input
                      type="email"
                      required={!connected}
                      placeholder={connected ? 'Optional — you can enter it at checkout' : undefined}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2.5 text-sm focus:border-coral-red focus:outline-none"
                    />
                  </label>
                </div>
                {!connected && (
                  <>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold text-forest-deep">
                    Street Address
                  </span>
                  <input
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2.5 text-sm focus:border-coral-red focus:outline-none"
                  />
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-xs font-semibold text-forest-deep">
                      City
                    </span>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2.5 text-sm focus:border-coral-red focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-xs font-semibold text-forest-deep">
                      PIN Code
                    </span>
                    <input
                      type="text"
                      required
                      inputMode="numeric"
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value)}
                      className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2.5 text-sm tabular-nums focus:border-coral-red focus:outline-none"
                    />
                  </label>
                </div>
                  </>
                )}
              </section>

              {!connected && (
              <>
              {/* Shipping Method */}
              <section className="rounded-2xl bg-cream-paper p-5 flex flex-col gap-2.5">
                <h2 className="font-headline text-xl font-semibold text-forest-ink">
                  Shipping Method
                </h2>
                <label
                  className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                    shippingMethod === 'express'
                      ? 'bg-butter-yellow ring-1 ring-forest-deep/30'
                      : 'bg-light-surface-container-low'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingMethod === 'express'}
                      onChange={() => {
                        setShippingMethod('express');
                        if (paymentMethod === 'cod') setPaymentMethod('upi');
                      }}
                      className="accent-light-primary"
                    />
                    <span className="font-body text-sm font-semibold">
                      Prepaid Express (2–4 days)
                    </span>
                  </div>
                  <span className="font-label text-xs font-semibold text-forest-deep">
                    FREE
                  </span>
                </label>

                <label
                  className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                    shippingMethod === 'cod'
                      ? 'bg-butter-yellow ring-1 ring-forest-deep/30'
                      : 'bg-light-surface-container-low'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingMethod === 'cod'}
                      onChange={() => {
                        setShippingMethod('cod');
                        setPaymentMethod('cod');
                      }}
                      className="accent-light-primary"
                    />
                    <span className="font-body text-sm">Cash on Delivery Standard</span>
                  </div>
                  <span className="font-label text-xs font-semibold tabular-nums">
                    {formatPrice(99)}
                  </span>
                </label>
              </section>

              {/* Payment Method */}
              <section className="rounded-2xl bg-cream-paper p-5 flex flex-col gap-2.5">
                <h2 className="font-headline text-xl font-semibold text-forest-ink">
                  Payment Method
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'upi' as const, label: 'UPI / GPay' },
                    { id: 'card' as const, label: 'Card' },
                    { id: 'cod' as const, label: 'Cash on Delivery' },
                  ].map((option) => (
                    <label
                      key={option.id}
                      className={`flex items-center gap-2 p-3 rounded-lg cursor-pointer transition-colors ${
                        paymentMethod === option.id
                          ? 'bg-butter-yellow ring-1 ring-forest-deep/30'
                          : 'bg-light-surface-container-low'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === option.id}
                        onChange={() => {
                          setPaymentMethod(option.id);
                          if (option.id === 'cod') {
                            setShippingMethod('cod');
                          } else {
                            setShippingMethod('express');
                          }
                        }}
                        className="accent-light-primary"
                      />
                      <span className="font-label text-xs font-semibold">
                        {option.label}
                      </span>
                    </label>
                  ))}
                </div>
              </section>
              </>
              )}
            </div>

            {/* Order Summary */}
            <aside className="rounded-2xl bg-cream-paper p-5 flex flex-col gap-4 shadow-sm">
              <h2 className="font-headline text-2xl font-semibold text-forest-ink">
                Order Summary
              </h2>
              <div className="flex flex-col gap-2.5">
                {cart.map((item) => (
                  <div
                    key={`${item.handle}-${item.variantLabel}`}
                    className="flex items-center gap-2.5"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      className="w-12 h-14 object-cover rounded shrink-0"
                    />
                    <div className="flex-1 min-w-0 text-xs">
                      <p className="font-semibold truncate">{item.title}</p>
                      <p className="text-forest-deep">Qty {item.quantity}</p>
                    </div>
                    <span className="font-body text-sm font-semibold tabular-nums shrink-0">
                      {formatPrice(item.unitPriceInr * item.quantity, true)}
                    </span>
                  </div>
                ))}
              </div>

              {giftNote.trim() && (
                <div className="rounded-lg bg-butter-yellow px-3 py-2 text-xs text-forest-ink">
                  <span className="font-semibold">Gift note: </span>
                  {giftNote}
                </div>
              )}

              <div className="flex flex-col gap-1">
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder={connected ? 'Discount code' : 'Promo (BLOOM10)'}
                    className="min-w-0 flex-1 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 text-xs focus:border-coral-red focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="shrink-0 px-3 py-2 rounded-lg bg-light-primary text-light-on-primary hover:bg-forest-deep font-label text-xs font-semibold cursor-pointer transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoFeedback && (
                  <p className="text-xs text-forest-deep font-medium">{promoFeedback}</p>
                )}
              </div>

              <div className="pt-3 border-t border-light-outline-variant/40 flex flex-col gap-1.5 font-body text-sm tabular-nums">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(cartSubtotalInr)}</span>
                </div>
                {discountInr > 0 && (
                  <div className="flex justify-between text-forest-deep">
                    <span>Promo ({appliedPromo})</span>
                    <span>−{formatPrice(discountInr)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-forest-deep font-semibold">
                    {connected ? 'Calculated at checkout' : shippingInr === 0 ? 'FREE' : formatPrice(shippingInr)}
                  </span>
                </div>
                <div className="flex justify-between font-headline text-lg font-semibold pt-1">
                  <span>Total</span>
                  <span>{formatPrice(totalInr)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-forest-deep active:scale-95 transition-all duration-150 cursor-pointer disabled:opacity-60"
              >
                <span>
                  {connected
                    ? submitting
                      ? 'Opening secure checkout…'
                      : `Continue to secure payment • ${formatPrice(totalInr, true)}`
                    : `Place Order • ${formatPrice(totalInr, true)}`}
                </span>
              </button>
              {checkoutError && (
                <p role="alert" className="text-xs font-medium text-coral-red">
                  {checkoutError}
                </p>
              )}
            </aside>
          </form>
        )}
      </main>
    </div>
  );
}
