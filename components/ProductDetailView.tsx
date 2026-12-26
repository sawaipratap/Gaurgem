'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronDown, Heart, Minus, Plus, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_ASSETS, ProductItem } from '@/lib/catalog';
import { SafeImage } from './SafeImage';
import { CartDrawer } from './CartDrawer';
import { useStore } from './StoreProvider';

export function ProductDetailView({ product }: { product: ProductItem }) {
  const { products, bagCount, addToCart, toggleWishlist, isWishlisted, formatPrice } = useStore();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [qty, setQty] = useState(1);

  const selectedVariant = product.variants[selectedVariantIdx] || product.variants[0];
  const displayPriceInr = product.priceInr + (selectedVariant.priceDeltaInr || 0);
  const wishlisted = isWishlisted(product.handle);
  const otherProducts = products.filter((p) => p.handle !== product.handle).slice(0, 4);

  const handleAdd = () => {
    addToCart(product, selectedVariant.label, qty, true);
  };

  return (
    <div className="bg-blush-tint text-forest-ink font-body antialiased min-h-screen flex flex-col">
      {/* Contextual Back Header */}
      <header className="sticky top-0 z-30 bg-brand-green">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            aria-label="Back to shop"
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
            href="/bag"
            aria-label="View bag"
            className="relative w-10 h-10 rounded-full bg-butter-yellow text-forest-ink flex items-center justify-center hover:bg-blush-tint transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-light-tertiary text-light-on-tertiary text-[11px] font-medium flex items-center justify-center tabular-nums">
              {bagCount}
            </span>
          </Link>
        </div>
      </header>

      <main className="relative overflow-hidden flex-1 max-w-6xl mx-auto w-full px-4 md:px-6 py-8 md:py-12">
        <SafeImage
          src={BRAND_ASSETS.flowerSticker}
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-6 -right-10 w-44 h-44 object-contain mix-blend-multiply opacity-15 rotate-12"
        />
        <SafeImage
          src={BRAND_ASSETS.flowerSticker}
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-10 -left-12 w-36 h-36 object-contain mix-blend-multiply opacity-15 -rotate-12"
        />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Product Gallery */}
          <div className="flex flex-col gap-4">
            <div className="relative rounded-2xl overflow-hidden bg-butter-yellow aspect-[3/4]">
              <SafeImage
                src={product.images[activeImageIdx]?.url || product.images[0].url}
                alt={product.images[activeImageIdx]?.alt || product.title}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-butter-yellow shadow-sm">
                  <SafeImage
                    src={BRAND_ASSETS.flowerSticker}
                    alt=""
                    className="w-5 h-5 object-contain mix-blend-multiply"
                  />
                  <span className="font-label text-[11px] font-medium uppercase text-forest-ink">
                    {product.badge}
                  </span>
                </div>
              )}
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                onClick={() => toggleWishlist(product.handle)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-cream-paper flex items-center justify-center text-light-tertiary hover:bg-butter-yellow transition-colors cursor-pointer shadow-sm"
              >
                <Heart
                  className="w-5 h-5"
                  fill={wishlisted ? 'currentColor' : 'none'}
                />
              </motion.button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {product.images.map((img, idx) => (
                <button
                  key={`${img.url}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View image ${idx + 1}: ${img.alt}`}
                  className={`rounded-xl overflow-hidden aspect-square border-2 transition-colors cursor-pointer ${
                    activeImageIdx === idx
                      ? 'border-forest-deep'
                      : 'border-light-outline-variant hover:border-forest-deep/60'
                  }`}
                >
                  <SafeImage
                    src={img.url}
                    alt={img.alt}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details & Purchase Controls */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-light-tertiary uppercase tracking-wider">
                {product.collectionName}
              </span>
              <h1 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-bold text-forest-ink text-balance">
                {product.title}
              </h1>
              <div className="flex items-center gap-2 tabular-nums pt-1 flex-wrap">
                <span className="font-headline text-2xl font-semibold text-forest-deep whitespace-nowrap">
                  {formatPrice(displayPriceInr)}
                </span>
                {product.compareAtPriceInr && (
                  <span className="font-body text-sm font-normal text-light-on-surface-variant line-through whitespace-nowrap">
                    {formatPrice(product.compareAtPriceInr)}
                  </span>
                )}
                {product.saveBadge && (
                  <span className="px-2.5 py-0.5 rounded-full bg-cream-paper border border-light-outline-variant text-forest-ink font-label text-[11px] font-medium whitespace-nowrap">
                    {product.saveBadge}
                  </span>
                )}
              </div>
            </div>

            <p className="font-body text-base text-light-on-surface-variant max-w-prose leading-relaxed">
              {product.description}
            </p>

            {/* Finish / Size Selector */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-forest-ink">
                Select Finish / Size
              </span>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant, idx) => {
                  const isActive = idx === selectedVariantIdx;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`px-4 py-2 rounded-full font-label text-xs font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-butter-yellow text-forest-ink ring-2 ring-forest-deep'
                          : 'bg-light-surface-container-low text-forest-ink hover:bg-cream-paper'
                      }`}
                    >
                      {variant.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Stepper & Add to Bag */}
            <div className="flex items-center gap-4">
              <div className="inline-flex items-center rounded-full bg-cream-paper text-forest-ink border border-light-outline-variant shrink-0">
                <button
                  type="button"
                  onClick={() => setQty((q) => (q > 1 ? q - 1 : 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-11 flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-label text-sm font-semibold tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-10 h-11 flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-forest-deep active:scale-95 transition-all duration-150 whitespace-nowrap cursor-pointer"
              >
                <SafeImage
                  src={BRAND_ASSETS.flowerSticker}
                  alt=""
                  className="w-5 h-5 rounded-full bg-white p-0.5 object-contain shrink-0"
                />
                <span>Add to Bag</span>
              </button>
            </div>

            {/* Care & Shipping Accordions */}
            <div className="flex flex-col pt-2 divide-y divide-light-outline-variant/40">
              <details className="py-3 group" open>
                <summary className="flex items-center justify-between cursor-pointer font-headline text-lg font-semibold text-forest-ink list-none">
                  <span>Materials &amp; Care</span>
                  <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
                </summary>
                <p className="pt-2 font-body text-sm font-normal text-light-on-surface-variant leading-relaxed">
                  {product.materialsCare}
                </p>
              </details>
              <details className="py-3 group">
                <summary className="flex items-center justify-between cursor-pointer font-headline text-lg font-semibold text-forest-ink list-none">
                  <span>Shipping &amp; Gift Wrapping</span>
                  <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
                </summary>
                <p className="pt-2 font-body text-sm font-normal text-light-on-surface-variant leading-relaxed">
                  {product.shippingInfo}
                </p>
              </details>
            </div>
          </div>
        </div>

        {/* More from The Bloom Avenue Drop */}
        <section className="relative z-10 mt-14 pt-8 border-t border-light-outline-variant/40">
          <h2 className="font-headline text-xl font-semibold text-forest-deep mb-4">
            more from the bloom avenue drop
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {otherProducts.map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.handle}`}
                className="group rounded-2xl bg-cream-paper p-2.5 flex flex-col gap-2 hover:-translate-y-0.5 transition-transform duration-200"
              >
                <div className="rounded-xl overflow-hidden bg-butter-yellow aspect-[3/4]">
                  <SafeImage
                    src={item.images[0].url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="px-1 py-1 flex flex-col gap-0.5">
                  <span className="font-headline text-sm font-semibold text-forest-ink truncate">
                    {item.shortTitle}
                  </span>
                  <span className="font-body text-xs text-forest-deep tabular-nums">
                    {formatPrice(item.priceInr)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-forest-deep text-cream-paper py-8 px-4 text-center">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-2">
          <Link href="/" className="bg-blush-tint rounded-full px-4 py-1">
            <SafeImage
              src={BRAND_ASSETS.logo}
              alt="Gaurgem Jewellery"
              fallbackLabel="Gaurgem"
              className="h-7 w-auto object-contain rounded-full"
            />
          </Link>
          <p className="font-body text-xs font-semibold">
            © {new Date().getFullYear()} Gaurgem Jewellery • hello@gaurgem.in
          </p>
        </div>
      </footer>

      <CartDrawer />
    </div>
  );
}
