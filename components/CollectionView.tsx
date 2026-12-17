'use client';

import React from 'react';
import Link from 'next/link';
import type { ProductCategory } from '@/lib/catalog';
import { SafeImage } from './SafeImage';
import { StoreHeader } from './StoreHeader';
import { StoreFooter } from './StoreFooter';
import { useStore } from './StoreProvider';

const BLURBS: Record<ProductCategory, string> = {
  earrings: 'petal hoops, studs & little drops for every ear.',
  bracelets: 'pearls, charms & clasps made for stacking.',
  necklaces: 'layer up a chain that tells your story.',
  rings: 'signets & stackers for your sunniest days.',
};

export function CollectionView({ category }: { category: ProductCategory }) {
  const { products, formatPrice } = useStore();
  const items = products.filter((p) => p.category === category);

  return (
    <div className="min-h-screen flex flex-col bg-brand-green text-forest-ink">
      <StoreHeader showAnnouncement={false} />
      <main className="flex-1 px-4 md:px-6 py-12 md:py-16">
        <div className="max-w-6xl mx-auto flex flex-col gap-6">
          <Link href="/#bloom-collection" className="text-sm font-semibold text-cream-paper/85 hover:text-butter-yellow w-fit">
            ← the bloom avenue collection
          </Link>
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-bold text-butter-yellow lowercase">
              {category}
            </h1>
            <p className="font-body text-sm font-normal text-cream-paper/85">{BLURBS[category]}</p>
          </div>

          {items.length === 0 ? (
            <p className="font-body text-sm text-cream-paper/85">New pieces are landing soon — check back shortly.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-stretch">
              {items.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.handle}`}
                  className="group rounded-2xl bg-cream-paper p-2.5 flex flex-col gap-2 h-full hover:-translate-y-0.5 transition-transform duration-200"
                >
                  <div className="relative rounded-xl overflow-hidden bg-butter-yellow aspect-[3/4]">
                    <SafeImage
                      src={p.images[0]?.url}
                      alt={p.images[0]?.alt || p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {p.badge && (
                      <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-blush-tint text-forest-ink font-label text-[11px] font-medium uppercase">
                        {p.badge}
                      </span>
                    )}
                  </div>
                  <div className="px-1 pb-1 flex flex-col gap-0.5 text-center">
                    <span className="font-headline text-base font-semibold text-forest-ink lowercase">{p.shortTitle}</span>
                    <span className="font-body text-sm tabular-nums text-forest-ink">
                      {formatPrice(p.priceInr)}
                      {p.compareAtPriceInr && (
                        <span className="ml-1.5 text-xs text-light-on-surface-variant line-through">
                          {formatPrice(p.compareAtPriceInr)}
                        </span>
                      )}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <StoreFooter />
    </div>
  );
}
