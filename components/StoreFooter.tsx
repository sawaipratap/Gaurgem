'use client';

import React from 'react';
import Link from 'next/link';
import { BRAND_ASSETS } from '@/lib/catalog';
import { SafeImage } from './SafeImage';
import { useStore } from './StoreProvider';

export function StoreFooter() {
  const { products } = useStore();
  const bundle = products.find((p) => p.category === 'bundles');
  return (
    <footer className="bg-forest-deep text-cream-paper py-12 px-4 md:px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col gap-2">
          <h3 className="font-headline text-xl font-semibold text-butter-yellow">
            Explore Gaurgem
          </h3>
          <nav className="flex flex-col gap-1.5 text-sm text-cream-paper/90">
            <Link href="/#bloom-collection" className="hover:text-butter-yellow w-fit">
              The Bloom Avenue Collection
            </Link>
            <Link href={bundle ? `/products/${bundle.handle}` : '/#bloom-collection'} className="hover:text-butter-yellow w-fit">
              Bundles of Comfort
            </Link>
            <Link href="/profile" className="hover:text-butter-yellow w-fit">
              My Profile &amp; Orders
            </Link>
            <Link href="/bag" className="hover:text-butter-yellow w-fit">
              Shopping Bag
            </Link>
          </nav>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-headline text-xl font-semibold text-butter-yellow">
            Reach out to us at:
          </h3>
          <a
            href="mailto:hello@gaurgem.in"
            className="font-body text-sm text-cream-paper underline hover:text-butter-yellow w-fit"
          >
            hello@gaurgem.in
          </a>
          <p className="font-body text-xs font-semibold text-butter-yellow">
            Mon–Sat, 10am to 6pm IST
          </p>
        </div>

        <div className="flex flex-col items-start md:items-end justify-between gap-4">
          <Link href="/" className="bg-blush-tint rounded-full px-4 py-1.5 shadow-sm">
            <SafeImage
              src={BRAND_ASSETS.logo}
              alt="Gaurgem Jewellery"
              fallbackLabel="Gaurgem"
              className="h-8 w-auto object-contain rounded-full"
            />
          </Link>
          <div className="flex flex-col md:items-end gap-1 text-xs font-semibold text-cream-paper">
            <span>© 2026 Gaurgem Jewellery</span>
            <Link href="/settings" className="hover:text-butter-yellow">
              Terms, Privacy &amp; Care Policies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
