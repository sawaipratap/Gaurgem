'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';
import {
  BRAND_ASSETS,
  FLOWER_REMINDERS,
  buildCategoryTiles,
} from '@/lib/catalog';
import { SafeImage } from './SafeImage';
import { StoreHeader } from './StoreHeader';
import { StoreFooter } from './StoreFooter';
import { useStore } from './StoreProvider';

export function HomeShopView() {
  const { products, addToCart, addLoveNote, loveNotes, formatPrice } = useStore();
  const categoryTiles = buildCategoryTiles(products);
  const [reminderIndex, setReminderIndex] = useState(0);
  const [reviewName, setReviewName] = useState('');
  const [reviewMessage, setReviewMessage] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const bundleProduct = products.find((p) => p.category === 'bundles');

  const handleStickerTap = () => {
    setReminderIndex((prev) => (prev + 1) % FLOWER_REMINDERS.length || 1);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewMessage.trim()) return;
    addLoveNote(reviewName, reviewMessage);
    setReviewName('');
    setReviewMessage('');
    setReviewSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-green text-forest-ink">
      <StoreHeader showAnnouncement />

      <main className="flex-1">
        {/* Full-Bleed Hero Banner */}
        <section className="relative w-full overflow-hidden">
          <div className="relative min-h-[420px] md:min-h-[500px] flex items-end">
            <SafeImage
              src={BRAND_ASSETS.heroBanner}
              alt="Model wearing layered Gaurgem gold charm necklaces in sunlit park"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-forest-ink/50" />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16 flex flex-col items-start gap-4"
            >
              <h1 className="font-display text-[32px] leading-[38px] md:text-[48px] md:leading-[54px] tracking-tight font-bold text-butter-yellow max-w-xl text-balance drop-shadow">
                wear your daydreams in gold.
              </h1>
              <p className="font-body text-base text-cream-paper/90 max-w-md text-pretty leading-relaxed">
                Hand-finished floral hoops, enamel charms, and sunlit signets made to collect like postcards.
              </p>
              <a
                href="#bloom-collection"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-butter-yellow text-forest-ink font-label text-sm font-semibold hover:bg-blush-tint active:scale-95 transition-all duration-150 whitespace-nowrap"
              >
                <span>Explore Collections</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </motion.div>
          </div>
        </section>

        {/* Subtle Scrapbook Strip */}
        <div className="bg-blush-tint py-3.5 px-4">
          <div className="max-w-6xl mx-auto flex items-center justify-center gap-4">
            <span className="font-headline text-base font-semibold text-forest-ink whitespace-nowrap">
              for a dreamer,
            </span>
            <SafeImage
              src={BRAND_ASSETS.flowerSticker}
              alt="Gaurgem flower sticker"
              className="w-6 h-6 object-contain mix-blend-multiply -rotate-12 flower-hover shrink-0"
            />
            <span className="font-headline text-base font-semibold text-forest-ink whitespace-nowrap">
              by a dreamer.
            </span>
          </div>
        </div>

        {/* Collection 1: The Bloom Avenue Collection */}
        <section id="bloom-collection" className="bg-brand-green py-12 md:py-16 px-4 md:px-6">
          <div className="max-w-6xl mx-auto flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-bold text-butter-yellow text-balance">
                the bloom avenue collection
              </h2>
              <p className="font-body text-sm font-normal text-cream-paper/85">
                made with love &amp; a little bit of sunshine.
              </p>
            </div>

            {categoryTiles.length === 0 && (
              <p className="font-body text-sm text-cream-paper/85">New pieces are landing soon — check back shortly.</p>
            )}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-stretch">
              {categoryTiles.map((tile) => (
                <Link
                  key={tile.label}
                  href={`/products/${tile.handle}`}
                  className="group rounded-2xl bg-cream-paper p-2.5 flex flex-col gap-2 h-full hover:-translate-y-0.5 transition-transform duration-200"
                >
                  <div className="relative rounded-xl overflow-hidden bg-butter-yellow aspect-[3/4]">
                    <SafeImage
                      src={tile.image}
                      alt={tile.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="px-1 py-1 text-center">
                    <span className="font-headline text-base font-semibold text-forest-ink lowercase">
                      {tile.label}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Subtle Story Block on Flower Pink */}
        <section className="bg-blush-tint py-14 md:py-20 px-4 md:px-6 relative overflow-hidden">
          <SafeImage
            src={BRAND_ASSETS.flowerSticker}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-8 -right-8 w-36 h-36 object-contain mix-blend-multiply opacity-15 rotate-12"
          />
          <SafeImage
            src={BRAND_ASSETS.flowerSticker}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -bottom-8 -left-8 w-32 h-32 object-contain mix-blend-multiply opacity-15 -rotate-12"
          />
          <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center gap-4">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9, rotate: 14 }}
              onClick={handleStickerTap}
              aria-label="Tap flower sticker for a reminder"
              className="cursor-pointer focus-visible:outline-2 focus-visible:outline-forest-deep rounded-full p-1"
            >
              <SafeImage
                src={BRAND_ASSETS.flowerSticker}
                alt="Tapable pink and orange flower sticker"
                className="w-12 h-12 object-contain mix-blend-multiply flower-hover"
              />
            </motion.button>

            <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-bold text-forest-deep max-w-lg text-balance">
              take your dreams seriously and your bad days lightly
            </h2>
            <p className="font-body text-sm font-normal text-light-on-surface-variant min-h-[21px]">
              {FLOWER_REMINDERS[reminderIndex === 0 ? 0 : reminderIndex]}
            </p>
          </div>
        </section>

        {/* Editorial Lifestyle Banner */}
        <section className="relative w-full min-h-[380px] md:min-h-[460px] flex items-center justify-center overflow-hidden">
          <SafeImage
            src={BRAND_ASSETS.lifestyleBanner}
            alt="Woman sitting on sunlit grass wearing Gaurgem jewellery"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-forest-ink/40" />
          <div className="relative z-10 max-w-4xl mx-auto px-4 text-center flex flex-col items-center gap-2">
            <p className="font-display text-[32px] leading-[38px] md:text-[48px] md:leading-[54px] font-bold text-butter-yellow drop-shadow text-balance">
              Crafted for dreamers, worn like sunshine.
            </p>
          </div>
        </section>

        {/* Collection 2: Bundles of Comfort */}
        {bundleProduct && (
        <section className="bg-brand-green py-12 md:py-16 px-4 md:px-6">
          <div className="max-w-4xl mx-auto flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-bold text-butter-yellow">
                bundles of comfort
              </h2>
              <p className="font-body text-sm font-normal text-cream-paper/85">
                your favorite pieces, bundled up with sweet savings ;)
              </p>
            </div>

            <article className="rounded-2xl bg-cream-paper overflow-hidden grid grid-cols-1 sm:grid-cols-2 items-center">
              <Link href={`/products/${bundleProduct.handle}`} className="h-full block">
                <SafeImage
                  src={bundleProduct.images[0]?.url}
                  alt={bundleProduct.title}
                  className="w-full h-56 sm:h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                />
              </Link>
              <div className="p-6 flex flex-col gap-2.5">
                <span className="inline-flex self-start px-3 py-0.5 rounded-full bg-blush-tint text-forest-ink font-label text-[11px] font-medium uppercase">
                  {bundleProduct.saveBadge}
                </span>
                <Link
                  href={`/products/${bundleProduct.handle}`}
                  className="font-headline text-xl font-semibold text-forest-ink hover:underline"
                >
                  {bundleProduct.title}
                </Link>
                <p className="font-body text-sm font-normal text-light-on-surface-variant">
                  Petal hoops, charm chain &amp; velvet gingham pouch.
                </p>
                <div className="flex items-center gap-2 tabular-nums">
                  <span className="font-body text-base font-semibold text-forest-ink">
                    {formatPrice(bundleProduct.priceInr)}
                  </span>
                  {bundleProduct.compareAtPriceInr && (
                    <span className="font-body text-xs text-light-on-surface-variant line-through">
                      {formatPrice(bundleProduct.compareAtPriceInr)}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(bundleProduct, bundleProduct.variants[0].label, 1, true)}
                  className="mt-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-forest-deep active:scale-95 transition-all duration-150 cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add Bundle</span>
                </button>
              </div>
            </article>
          </div>
        </section>
        )}

        {/* Tell Us How You Feel / Community Review Form */}
        <section
          id="review-form"
          className="bg-blush-tint py-14 md:py-16 px-4 md:px-6 relative overflow-hidden"
        >
          <SafeImage
            src={BRAND_ASSETS.flowerSticker}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -bottom-10 -right-10 w-40 h-40 object-contain mix-blend-multiply opacity-15 rotate-12"
          />
          <div className="relative z-10 max-w-xl mx-auto flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-bold text-forest-deep">
                tell us how you feel
              </h2>
              <p className="font-body text-sm font-normal text-light-on-surface-variant">
                leave a love note or reach out for any query
              </p>
            </div>

            <form onSubmit={handleReviewSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1 w-full">
                <span className="font-label text-xs font-semibold uppercase tracking-wider text-forest-deep">
                  Your Name
                </span>
                <input
                  type="text"
                  required
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  placeholder="e.g. Priya"
                  className="w-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant px-4 py-3 text-sm text-forest-ink placeholder:text-light-outline focus:border-coral-red focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1 w-full">
                <span className="font-label text-xs font-semibold uppercase tracking-wider text-forest-deep">
                  Your Review
                </span>
                <textarea
                  rows={4}
                  maxLength={600}
                  required
                  value={reviewMessage}
                  onChange={(e) => setReviewMessage(e.target.value)}
                  placeholder="what made you feel radiant today?"
                  className="w-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant px-4 py-3 text-sm text-forest-ink placeholder:text-light-outline focus:border-coral-red focus:outline-none"
                />
                <span className="font-label text-[11px] font-medium text-forest-deep text-right tabular-nums">
                  {reviewMessage.length} / 600
                </span>
              </label>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-forest-deep active:scale-95 transition-all duration-150 cursor-pointer"
                >
                  <span>Send It</span>
                </button>
                {reviewSubmitted && (
                  <span className="font-body text-sm font-normal text-forest-deep">
                    Thank you! Your note is pinned.
                  </span>
                )}
              </div>
            </form>

            {loveNotes.length > 0 && (
              <div className="pt-4 flex flex-col gap-2">
                {loveNotes.map((note) => (
                  <div
                    key={note.id}
                    className="rounded-xl bg-cream-paper px-4 py-3 flex flex-col gap-1"
                  >
                    <div className="flex items-center justify-between text-xs text-forest-deep font-semibold">
                      <span>{note.name}</span>
                      <span className="text-light-on-surface-variant font-normal">{note.createdAt}</span>
                    </div>
                    <p className="font-body text-sm text-forest-ink">{note.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <StoreFooter />
    </div>
  );
}
