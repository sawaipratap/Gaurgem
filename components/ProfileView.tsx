'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Settings, ShoppingBag, SlidersHorizontal, Store, User } from 'lucide-react';
import { BRAND_ASSETS } from '@/lib/catalog';
import { SafeImage } from './SafeImage';
import { useStore } from './StoreProvider';

export function ProfileView() {
  const router = useRouter();
  const {
    products,
    profile,
    orders,
    wishlist,
    bagCount,
    reorderItems,
    toggleWishlist,
    updateProfile,
    formatPrice,
  } = useStore();

  const [editingAddress, setEditingAddress] = useState(false);
  const [street, setStreet] = useState(profile.street);
  const [city, setCity] = useState(profile.city);
  const [pinCode, setPinCode] = useState(profile.pinCode);

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.handle));
  const firstName = profile.name.split(' ')[0] || 'Priya';

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      street,
      city,
      pinCode,
      addressLabel: `Home — ${city}`,
    });
    setEditingAddress(false);
  };

  return (
    <div className="bg-brand-green text-forest-ink font-body antialiased min-h-screen flex flex-col">
      {/* Shared Shell Header */}
      <header className="sticky top-0 z-30 bg-brand-green">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Link
              href="/"
              aria-label="Back to store"
              className="w-10 h-10 rounded-full bg-butter-yellow text-forest-ink flex items-center justify-center hover:bg-blush-tint transition-colors"
            >
              <Store className="w-5 h-5" />
            </Link>
            <Link
              href="/settings"
              aria-label="Account settings"
              className="w-10 h-10 rounded-full bg-butter-yellow text-forest-ink flex items-center justify-center hover:bg-blush-tint transition-colors"
            >
              <Settings className="w-5 h-5" />
            </Link>
          </div>

          <Link href="/" className="bg-blush-tint rounded-full px-3.5 py-1 shadow-sm">
            <SafeImage
              src={BRAND_ASSETS.logo}
              alt="Gaurgem Jewellery"
              fallbackLabel="Gaurgem"
              className="h-8 w-auto object-contain rounded-full"
            />
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/profile"
              aria-label="Your profile"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-blush-tint text-forest-ink"
            >
              <User className="w-5 h-5 fill-current" />
            </Link>
            <Link
              href="/bag"
              aria-label="Shopping bag"
              className="relative w-10 h-10 rounded-full bg-butter-yellow text-forest-ink flex items-center justify-center hover:bg-blush-tint transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-light-tertiary text-light-on-tertiary text-[11px] font-medium flex items-center justify-center tabular-nums">
                {bagCount}
              </span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Profile Greeting Band */}
        <section className="relative overflow-hidden bg-blush-tint py-8 px-4 md:px-6">
          <SafeImage
            src={BRAND_ASSETS.flowerSticker}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-6 -right-8 w-36 h-36 object-contain mix-blend-multiply opacity-15 rotate-12"
          />
          <div className="relative z-10 max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <SafeImage
                src={profile.avatar}
                alt={profile.name}
                className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover"
              />
              <div>
                <h1 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-bold text-forest-deep">
                  hi, {firstName}!
                </h1>
                <p className="font-body text-sm font-normal text-forest-ink">
                  {profile.tier} • {profile.email}
                </p>
              </div>
            </div>
            <Link
              href="/settings"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-cream-paper font-label text-xs font-semibold hover:bg-butter-yellow transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Edit Preferences</span>
            </Link>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-4 md:px-6 py-10 flex flex-col gap-8">
          {/* Active & Past Orders */}
          <div id="orders" className="flex flex-col gap-4">
            <h2 className="font-headline text-2xl font-semibold text-butter-yellow">
              your orders
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {orders.map((order) => {
                const summaryTitle = order.items
                  .map((i) => i.title)
                  .join(' + ');
                const isDelivered = order.status === 'Delivered';

                return (
                  <article
                    key={order.id}
                    className="rounded-2xl bg-cream-paper p-5 flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-label text-xs font-semibold text-forest-deep tabular-nums">
                        #{order.id} • {order.dateLabel}
                      </span>
                      <span
                        className={`px-3 py-0.5 rounded-full font-label text-[11px] font-medium ${
                          isDelivered
                            ? 'bg-butter-yellow text-forest-ink'
                            : 'bg-forest-deep text-cream-paper'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <p className="font-headline text-lg font-semibold text-forest-ink">
                      {summaryTitle}
                    </p>
                    <div className="flex items-center justify-between pt-2">
                      <span className="font-body text-sm font-bold tabular-nums">
                        {formatPrice(order.totalInr)}
                      </span>
                      {isDelivered ? (
                        <button
                          type="button"
                          onClick={() => {
                            reorderItems(order);
                            router.push('/bag');
                          }}
                          className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-xs font-semibold hover:bg-forest-deep transition-colors cursor-pointer"
                        >
                          Reorder
                        </button>
                      ) : (
                        <Link
                          href={`/order-confirmation?order=${encodeURIComponent(order.id)}`}
                          className="font-label text-xs font-semibold text-light-primary underline hover:text-forest-deep"
                        >
                          Track Parcel
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Saved Wishlist & Addresses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div id="wishlist" className="flex flex-col gap-4">
              <h2 className="font-headline text-2xl font-semibold text-butter-yellow">
                saved wishlist
              </h2>
              {wishlistedProducts.length === 0 ? (
                <div className="rounded-2xl bg-cream-paper p-5 flex items-center justify-between gap-4">
                  <p className="font-body text-sm text-light-on-surface-variant">
                    Tap the heart on any piece to save it here.
                  </p>
                  <Link
                    href="/#bloom-collection"
                    className="px-4 py-2 rounded-full bg-butter-yellow font-label text-xs font-semibold whitespace-nowrap"
                  >
                    Shop Gems
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {wishlistedProducts.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl bg-cream-paper p-4 flex items-center gap-4"
                    >
                      <SafeImage
                        src={item.images[0].url}
                        alt={item.title}
                        className="w-16 h-20 object-cover rounded-lg shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-headline text-base font-semibold text-forest-ink truncate">
                          {item.title}
                        </p>
                        <p className="font-body text-sm text-forest-deep tabular-nums">
                          {formatPrice(item.priceInr)}
                        </p>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(item.handle)}
                          className="text-xs text-light-on-surface-variant underline hover:text-light-tertiary mt-1 cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                      <Link
                        href={`/products/${item.handle}`}
                        className="px-4 py-2 rounded-full bg-butter-yellow font-label text-xs font-semibold hover:bg-blush-tint transition-colors shrink-0"
                      >
                        View
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="font-headline text-2xl font-semibold text-butter-yellow">
                saved address
              </h2>
              <div className="rounded-2xl bg-cream-paper p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-headline text-base font-semibold text-forest-ink">
                    {profile.addressLabel}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-butter-yellow font-label text-[11px] font-medium">
                      Default
                    </span>
                    <button
                      type="button"
                      onClick={() => setEditingAddress((prev) => !prev)}
                      className="font-label text-xs font-semibold text-light-primary underline cursor-pointer"
                    >
                      {editingAddress ? 'Cancel' : 'Edit'}
                    </button>
                  </div>
                </div>

                {editingAddress ? (
                  <form onSubmit={handleSaveAddress} className="flex flex-col gap-2 pt-2">
                    <input
                      type="text"
                      required
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      placeholder="Street Address"
                      className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 text-xs focus:border-coral-red focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="City"
                        className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 text-xs focus:border-coral-red focus:outline-none"
                      />
                      <input
                        type="text"
                        required
                        value={pinCode}
                        onChange={(e) => setPinCode(e.target.value)}
                        placeholder="PIN Code"
                        className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 text-xs tabular-nums focus:border-coral-red focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="self-start px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-xs font-semibold hover:bg-forest-deep cursor-pointer"
                    >
                      Save Address
                    </button>
                  </form>
                ) : (
                  <p className="font-body text-sm text-light-on-surface-variant">
                    {profile.street}, {profile.city} {profile.pinCode}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-forest-deep text-cream-paper py-6 px-4 text-center">
        <p className="font-body text-xs font-semibold">
          © 2026 Gaurgem Jewellery • hello@gaurgem.in
        </p>
      </footer>
    </div>
  );
}
