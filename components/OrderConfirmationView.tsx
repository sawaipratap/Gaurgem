'use client';

import React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion } from 'motion/react';
import { BRAND_ASSETS } from '@/lib/catalog';
import { SafeImage } from './SafeImage';
import { useStore } from './StoreProvider';

export function OrderConfirmationView() {
  const searchParams = useSearchParams();
  const orderIdParam = searchParams.get('order');
  const { orders, latestOrder, formatPrice } = useStore();

  const order =
    (orderIdParam && orders.find((o) => o.id === orderIdParam)) || latestOrder;

  return (
    <div className="bg-blush-tint text-forest-ink font-body antialiased min-h-screen flex flex-col">
      <header className="bg-brand-green py-3 px-4 flex justify-center">
        <Link href="/" className="bg-blush-tint rounded-full px-4 py-1 shadow-sm">
          <SafeImage
            src={BRAND_ASSETS.logo}
            alt="Gaurgem Jewellery"
            fallbackLabel="Gaurgem"
            className="h-8 w-auto object-contain rounded-full"
          />
        </Link>
      </header>

      <main className="relative overflow-hidden flex-1 max-w-xl mx-auto w-full px-4 py-12 flex flex-col items-center text-center gap-6">
        <SafeImage
          src={BRAND_ASSETS.flowerSticker}
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-6 -right-8 w-36 h-36 object-contain mix-blend-multiply opacity-15 rotate-12"
        />
        <SafeImage
          src={BRAND_ASSETS.flowerSticker}
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-10 -left-8 w-32 h-32 object-contain mix-blend-multiply opacity-15 -rotate-12"
        />

        <motion.div
          initial={{ scale: 0.85, rotate: -10, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
          className="relative z-10"
        >
          <SafeImage
            src={BRAND_ASSETS.flowerSticker}
            alt="Celebratory Gaurgem flower sticker"
            className="w-16 h-16 object-contain mix-blend-multiply"
          />
        </motion.div>

        <div className="relative z-10 flex flex-col gap-2">
          <span className="inline-flex self-center px-3 py-1 rounded-full bg-cream-paper border border-light-outline-variant text-forest-ink font-label text-[11px] font-medium uppercase tracking-wider">
            Order #{order.id} Confirmed
          </span>
          <h1 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-bold text-forest-deep text-balance">
            your gems are getting wrapped with love!
          </h1>
          <p className="font-body text-base text-forest-ink">
            We sent a keepsake receipt to {order.email}. Expected arrival: {order.expectedArrival}.
          </p>
        </div>

        <div className="relative z-10 w-full rounded-2xl bg-cream-paper p-5 flex flex-col gap-4 text-left shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant/40">
            <span className="font-headline text-xl font-semibold text-forest-ink">
              Parcel Summary
            </span>
            <span className="font-body text-sm font-bold tabular-nums">
              {formatPrice(order.totalInr)}
            </span>
          </div>

          {order.items.map((item) => (
            <div
              key={`${item.handle}-${item.variantLabel}`}
              className="flex items-center gap-2.5"
            >
              <SafeImage
                src={item.image}
                alt={item.title}
                className="w-12 h-14 object-cover rounded shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="font-body text-sm font-semibold truncate">{item.title}</p>
                <p className="font-body text-xs text-light-on-surface-variant">
                  {item.variantLabel} • Qty {item.quantity}
                </p>
              </div>
              <span className="font-body text-xs font-semibold tabular-nums">
                {formatPrice(item.unitPriceInr * item.quantity)}
              </span>
            </div>
          ))}

          {order.giftNote && (
            <div className="rounded-lg bg-butter-yellow px-3 py-2 text-xs text-forest-ink">
              <span className="font-semibold">Handwritten gift note: </span>
              {order.giftNote}
            </div>
          )}
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/profile"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-cream-paper text-forest-ink font-label text-sm font-semibold hover:bg-butter-yellow transition-colors"
          >
            Track in Profile
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-forest-deep transition-colors"
          >
            Back to Shop
          </Link>
        </div>
      </main>
    </div>
  );
}
