'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, Store } from 'lucide-react';
import { BRAND_ASSETS } from '@/lib/catalog';
import { SafeImage } from './SafeImage';
import { CurrencyCode, useStore } from './StoreProvider';

export function SettingsView() {
  const {
    profile,
    preferences,
    updateProfile,
    updatePreferences,
    resetDemoSession,
  } = useStore();

  const [displayName, setDisplayName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [notifyOrders, setNotifyOrders] = useState(preferences.notifyOrders);
  const [notifyDrops, setNotifyDrops] = useState(preferences.notifyDrops);
  const [notifyBirthday, setNotifyBirthday] = useState(preferences.notifyBirthday);
  const [currency, setCurrency] = useState<CurrencyCode>(preferences.currency);
  const [shippingRegion, setShippingRegion] = useState(preferences.shippingRegion);
  const [savedNotice, setSavedNotice] = useState(false);
  const [showPrivacyPanel, setShowPrivacyPanel] = useState(false);
  const [resetNotice, setResetNotice] = useState(false);

  const handleSave = () => {
    updateProfile({ name: displayName, phone });
    updatePreferences({
      notifyOrders,
      notifyDrops,
      notifyBirthday,
      currency,
      shippingRegion,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleSignOutReset = () => {
    resetDemoSession();
    setDisplayName('Priya Sharma');
    setPhone('+91 98450 11223');
    setNotifyOrders(true);
    setNotifyDrops(true);
    setNotifyBirthday(false);
    setCurrency('INR');
    setShippingRegion('India');
    setResetNotice(true);
    setTimeout(() => setResetNotice(false), 3000);
  };

  return (
    <div className="bg-blush-tint text-forest-ink font-body antialiased min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 bg-brand-green">
        <div className="max-w-5xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <Link
            href="/profile"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-butter-yellow text-forest-ink font-label text-sm font-semibold hover:bg-blush-tint transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Profile</span>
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
            href="/"
            aria-label="Shop"
            className="w-10 h-10 rounded-full bg-butter-yellow text-forest-ink flex items-center justify-center hover:bg-blush-tint transition-colors"
          >
            <Store className="w-5 h-5" />
          </Link>
        </div>
      </header>

      <main className="relative overflow-hidden flex-1 max-w-3xl mx-auto w-full px-4 py-8 flex flex-col gap-6">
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

        <div className="relative z-10">
          <h1 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-bold text-forest-deep">
            account &amp; preferences
          </h1>
        </div>

        {/* Profile Details */}
        <section className="relative z-10 rounded-2xl bg-cream-paper p-5 flex flex-col gap-4">
          <h2 className="font-headline text-xl font-semibold text-forest-ink">
            Profile Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-forest-deep">
                Display Name
              </span>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 text-sm focus:border-coral-red focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-forest-deep">
                Phone
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 text-sm tabular-nums focus:border-coral-red focus:outline-none"
              />
            </label>
          </div>
        </section>

        {/* Notifications */}
        <section className="relative z-10 rounded-2xl bg-cream-paper p-5 flex flex-col gap-2">
          <h2 className="font-headline text-xl font-semibold text-forest-ink">
            Notifications
          </h2>
          <label className="flex items-center justify-between py-2 cursor-pointer">
            <div>
              <p className="font-body text-sm font-semibold">Order &amp; Parcel Updates</p>
              <p className="font-body text-xs text-light-on-surface-variant">
                WhatsApp &amp; email tracking alerts
              </p>
            </div>
            <input
              type="checkbox"
              checked={notifyOrders}
              onChange={(e) => setNotifyOrders(e.target.checked)}
              className="w-5 h-5 rounded accent-light-primary"
            />
          </label>
          <label className="flex items-center justify-between py-2 cursor-pointer">
            <div>
              <p className="font-body text-sm font-semibold">New Collection Drops</p>
              <p className="font-body text-xs text-light-on-surface-variant">
                Early access to small-batch releases
              </p>
            </div>
            <input
              type="checkbox"
              checked={notifyDrops}
              onChange={(e) => setNotifyDrops(e.target.checked)}
              className="w-5 h-5 rounded accent-light-primary"
            />
          </label>
          <label className="flex items-center justify-between py-2 cursor-pointer">
            <div>
              <p className="font-body text-sm font-semibold">Birthday Surprises &amp; Promos</p>
              <p className="font-body text-xs text-light-on-surface-variant">
                Sweet offers once a month
              </p>
            </div>
            <input
              type="checkbox"
              checked={notifyBirthday}
              onChange={(e) => setNotifyBirthday(e.target.checked)}
              className="w-5 h-5 rounded accent-light-primary"
            />
          </label>
        </section>

        {/* Currency & Region */}
        <section className="relative z-10 rounded-2xl bg-cream-paper p-5 flex flex-col gap-3">
          <h2 className="font-headline text-xl font-semibold text-forest-ink">
            Currency &amp; Region
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-forest-deep">
                Currency
              </span>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 text-sm focus:border-coral-red focus:outline-none"
              >
                <option value="INR">INR (RS. ₹)</option>
                <option value="USD">USD ($)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-forest-deep">
                Shipping Region
              </span>
              <select
                value={shippingRegion}
                onChange={(e) =>
                  setShippingRegion(
                    e.target.value as 'India' | 'United States' | 'United Kingdom'
                  )
                }
                className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 text-sm focus:border-coral-red focus:outline-none"
              >
                <option value="India">India</option>
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
              </select>
            </label>
          </div>
        </section>

        {/* Support & Privacy */}
        <section id="privacy" className="relative z-10 rounded-2xl bg-cream-paper p-5 flex flex-col gap-3">
          <h2 className="font-headline text-xl font-semibold text-forest-ink">
            Privacy &amp; Help
          </h2>
          <div className="flex flex-wrap gap-2">
            <a
              href="mailto:hello@gaurgem.in"
              className="px-4 py-2 rounded-full bg-blush-tint text-forest-ink font-label text-xs font-semibold hover:bg-butter-yellow transition-colors"
            >
              Contact Support
            </a>
            <button
              type="button"
              onClick={() => setShowPrivacyPanel((prev) => !prev)}
              className="px-4 py-2 rounded-full bg-light-surface-container-low font-label text-xs font-semibold hover:bg-butter-yellow transition-colors cursor-pointer"
            >
              Privacy Controls
            </button>
            <button
              type="button"
              onClick={handleSignOutReset}
              className="px-4 py-2 rounded-full bg-light-surface-container-low text-light-error border border-light-error font-label text-xs font-semibold hover:bg-blush-tint transition-colors cursor-pointer"
            >
              Sign Out
            </button>
          </div>

          {showPrivacyPanel && (
            <div className="mt-2 rounded-xl bg-butter-yellow p-3 text-xs text-forest-ink leading-relaxed">
              Your Gaurgem keepsake bag, wishlist, and address preferences are saved locally in your browser until you connect your Shopify store handle.
            </div>
          )}

          {resetNotice && (
            <p className="text-xs font-semibold text-forest-deep">
              Session preferences reset to defaults.
            </p>
          )}
        </section>

        <div className="relative z-10 flex items-center justify-end gap-3">
          {savedNotice && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest-deep">
              <Check className="w-4 h-4" />
              Preferences saved!
            </span>
          )}
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-forest-deep active:scale-95 transition-all duration-150 cursor-pointer"
          >
            Save Preferences
          </button>
        </div>
      </main>

      <footer className="bg-forest-deep text-cream-paper py-6 px-4 text-center">
        <p className="font-body text-xs font-semibold">
          © 2026 Gaurgem Jewellery • hello@gaurgem.in
        </p>
      </footer>
    </div>
  );
}
