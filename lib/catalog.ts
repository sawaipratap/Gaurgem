export const BRAND_ASSETS = {
  logo: '/assets/aistudio/screen_45af185e.jpeg',
  flowerSticker: '/assets/aistudio/screen_4459c5cc.jpeg',
  heroBanner: '/assets/stock/hero-banner.jpg',
  lifestyleBanner: '/assets/stock/lifestyle-banner.jpg',
  unboxingKeepsake: '/assets/stock/unboxing-keepsake.jpg',
  priyaAvatar: '/assets/stock/priya-avatar.jpg',
  petalHoops: '/assets/stock/petal-hoops.jpg',
  cherryBracelet: '/assets/stock/cherry-bracelet.jpg',
  charmNecklace: '/assets/stock/charm-necklace.jpg',
  sunburstRing: '/assets/stock/sunburst-ring.jpg',
  bundleBox: '/assets/stock/bundle-box.jpg',
} as const;

export type ProductCategory = 'earrings' | 'bracelets' | 'necklaces' | 'rings' | 'bundles';

export interface ProductVariant {
  id: string;
  label: string;
  shopifyVariantId: string;
  priceDeltaInr?: number;
}

export interface ProductItem {
  id: string;
  handle: string;
  category: ProductCategory;
  categoryLabel: string;
  collectionName: string;
  title: string;
  shortTitle: string;
  priceInr: number;
  compareAtPriceInr?: number;
  saveBadge?: string;
  badge?: string;
  description: string;
  materialsCare: string;
  shippingInfo: string;
  images: { url: string; alt: string }[];
  variants: ProductVariant[];
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'prod-petal-hoops',
    handle: 'petal-drop-gold-hoops',
    category: 'earrings',
    categoryLabel: 'earrings',
    collectionName: 'The Bloom Avenue Drop',
    title: 'Petal Drop Gold Hoops',
    shortTitle: 'Petal Drop Hoops',
    priceInr: 1499,
    compareAtPriceInr: 1899,
    saveBadge: 'Save 21%',
    badge: 'Bestseller',
    description:
      'Sculpted like pressed wildflowers dipped in 18k gold vermeil. Featherlight for all-day wear, from slow coffee mornings to golden-hour walks.',
    materialsCare:
      'Recycled brass core plated in 2.5 microns of 18k gold. Hypoallergenic, nickel-free posts. Store in your Gaurgem linen pouch after wearing.',
    shippingInfo:
      'Dispatched within 24 hours in our keepsake kraft box with striped tissue, a flower sticker, and free prepaid delivery across India.',
    images: [
      { url: BRAND_ASSETS.petalHoops, alt: 'Petal Drop Gold Hoops' },
      { url: BRAND_ASSETS.heroBanner, alt: 'Petal Drop Gold Hoops styled in sunlight' },
      { url: BRAND_ASSETS.unboxingKeepsake, alt: 'Gaurgem keepsake packaging' },
    ],
    variants: [
      { id: 'vermeil', label: '18k Gold Vermeil', shopifyVariantId: 'gid://shopify/ProductVariant/1001' },
      { id: 'silver', label: '925 Sterling Silver', shopifyVariantId: 'gid://shopify/ProductVariant/1002' },
      { id: 'rosegold', label: 'Rose Gold Plated', shopifyVariantId: 'gid://shopify/ProductVariant/1003' },
    ],
  },
  {
    id: 'prod-cherry-bracelet',
    handle: 'cherry-pearl-bracelet',
    category: 'bracelets',
    categoryLabel: 'bracelets',
    collectionName: 'The Bloom Avenue Drop',
    title: 'Cherry Pearl Bracelet',
    shortTitle: 'Cherry Bracelet',
    priceInr: 1199,
    compareAtPriceInr: 1499,
    saveBadge: 'Save 20%',
    badge: 'Small Batch',
    description:
      'Hand-strung freshwater pearl droplets paired with glossy coral-red enamel cherry charms and an adjustable golden clasp made for layering.',
    materialsCare:
      '18k gold-plated stainless steel chain with hand-painted enamel charms and natural freshwater pearls. Keep away from perfume and moisture.',
    shippingInfo:
      'Dispatched within 24 hours in our keepsake kraft box with striped tissue, a flower sticker, and free prepaid delivery across India.',
    images: [
      { url: BRAND_ASSETS.cherryBracelet, alt: 'Cherry Pearl Bracelet' },
      { url: BRAND_ASSETS.lifestyleBanner, alt: 'Cherry Pearl Bracelet worn outdoors' },
      { url: BRAND_ASSETS.unboxingKeepsake, alt: 'Gaurgem keepsake packaging' },
    ],
    variants: [
      { id: '6.5in', label: 'Standard 6.5 in', shopifyVariantId: 'gid://shopify/ProductVariant/2001' },
      { id: '7.5in', label: 'Relaxed 7.5 in', shopifyVariantId: 'gid://shopify/ProductVariant/2002' },
      { id: 'charm-set', label: 'Bracelet + Extra Charm', shopifyVariantId: 'gid://shopify/ProductVariant/2003', priceDeltaInr: 250 },
    ],
  },
  {
    id: 'prod-charm-necklace',
    handle: 'daydream-charm-necklace',
    category: 'necklaces',
    categoryLabel: 'necklaces',
    collectionName: 'The Bloom Avenue Drop',
    title: 'Daydream Charm Chain',
    shortTitle: 'Daydream Charm Chain',
    priceInr: 2299,
    compareAtPriceInr: 2699,
    saveBadge: 'Save 15%',
    badge: 'Editorial Pick',
    description:
      'A sunlit paperclip link necklace dotted with botanical pendants, tiny luck coins, and hand-enamelled blossoms meant to collect stories.',
    materialsCare:
      'Tarnish-resistant 18k gold PVD finish over recycled brass. Designed for everyday layering with a custom lobster clasp.',
    shippingInfo:
      'Dispatched within 24 hours in our keepsake kraft box with striped tissue, a flower sticker, and free prepaid delivery across India.',
    images: [
      { url: BRAND_ASSETS.charmNecklace, alt: 'Daydream Charm Chain Necklace' },
      { url: BRAND_ASSETS.heroBanner, alt: 'Layered Daydream Charm Chain in sunlit park' },
      { url: BRAND_ASSETS.unboxingKeepsake, alt: 'Gaurgem keepsake packaging' },
    ],
    variants: [
      { id: '16in', label: '16 in Collar', shopifyVariantId: 'gid://shopify/ProductVariant/3001' },
      { id: '18in', label: '18 in Everyday', shopifyVariantId: 'gid://shopify/ProductVariant/3002' },
      { id: '20in', label: '20 in Layering', shopifyVariantId: 'gid://shopify/ProductVariant/3003' },
    ],
  },
  {
    id: 'prod-sunburst-ring',
    handle: 'sunburst-pink-signet',
    category: 'rings',
    categoryLabel: 'rings',
    collectionName: 'The Bloom Avenue Drop',
    title: 'Sunburst Pink Signet',
    shortTitle: 'Sunburst Pink Signet',
    priceInr: 1999,
    compareAtPriceInr: 2399,
    saveBadge: 'Save 17%',
    badge: 'Limited Run',
    description:
      'Carved starburst engraving cradling a rosy tourmaline-toned cabochon in warm brushed gold. Chunky yet effortlessly comfortable.',
    materialsCare:
      'Solid 18k gold vermeil over 925 sterling silver with a hand-set blush stone. Buff gently with the included Gaurgem cloth.',
    shippingInfo:
      'Dispatched within 24 hours in our keepsake kraft box with striped tissue, a flower sticker, and free prepaid delivery across India.',
    images: [
      { url: BRAND_ASSETS.sunburstRing, alt: 'Sunburst Pink Signet Ring' },
      { url: BRAND_ASSETS.lifestyleBanner, alt: 'Sunburst Pink Signet styled on sunlit grass' },
      { url: BRAND_ASSETS.unboxingKeepsake, alt: 'Gaurgem keepsake packaging' },
    ],
    variants: [
      { id: 'size-6', label: 'Size 6 (US)', shopifyVariantId: 'gid://shopify/ProductVariant/4001' },
      { id: 'size-7', label: 'Size 7 (US)', shopifyVariantId: 'gid://shopify/ProductVariant/4002' },
      { id: 'size-8', label: 'Size 8 (US)', shopifyVariantId: 'gid://shopify/ProductVariant/4003' },
    ],
  },
  {
    id: 'prod-golden-hour-trio',
    handle: 'golden-hour-trio-bundle',
    category: 'bundles',
    categoryLabel: 'bundles',
    collectionName: 'Bundles of Comfort',
    title: 'Golden Hour Trio',
    shortTitle: 'Golden Hour Trio',
    priceInr: 3199,
    compareAtPriceInr: 3999,
    saveBadge: 'Save 20%',
    badge: 'Gift Box',
    description:
      'Petal hoops, charm chain & velvet gingham pouch — our three signature keepsakes bundled up with sweet savings and ready for gifting.',
    materialsCare:
      'Includes 18k gold vermeil Petal Drop Hoops, Daydream Charm Chain (18 in), and our embroidered velvet gingham travel pouch.',
    shippingInfo:
      'Ships complimentary in a keepsake gift box with a handwritten note card and two bonus Gaurgem flower stickers.',
    images: [
      { url: BRAND_ASSETS.bundleBox, alt: 'The Golden Hour Trio Bundle' },
      { url: BRAND_ASSETS.unboxingKeepsake, alt: 'Golden Hour Trio keepsake box' },
      { url: BRAND_ASSETS.petalHoops, alt: 'Petal Drop Hoops inside the trio' },
    ],
    variants: [
      { id: 'gold-trio', label: '18k Gold Vermeil Set', shopifyVariantId: 'gid://shopify/ProductVariant/5001' },
      { id: 'mixed-trio', label: 'Mixed Metal Set', shopifyVariantId: 'gid://shopify/ProductVariant/5002' },
    ],
  },
];

export const CATEGORY_TILES = [
  {
    label: 'earrings',
    handle: 'petal-drop-gold-hoops',
    image: BRAND_ASSETS.petalHoops,
    alt: 'Earrings',
  },
  {
    label: 'bracelets',
    handle: 'cherry-pearl-bracelet',
    image: BRAND_ASSETS.cherryBracelet,
    alt: 'Bracelets',
  },
  {
    label: 'necklaces',
    handle: 'daydream-charm-necklace',
    image: BRAND_ASSETS.charmNecklace,
    alt: 'Necklaces',
  },
  {
    label: 'rings',
    handle: 'sunburst-pink-signet',
    image: BRAND_ASSETS.sunburstRing,
    alt: 'Rings',
  },
] as const;

const TILE_ORDER = ['earrings', 'bracelets', 'necklaces', 'rings'] as const;

export interface CategoryTile {
  label: string;
  handle: string;
  image: string;
  alt: string;
}

/** One homepage tile per category that has a product in the live (Shopify) catalog. */
export function buildCategoryTiles(products: ProductItem[]): CategoryTile[] {
  const tiles: CategoryTile[] = [];
  for (const label of TILE_ORDER) {
    const p = products.find((x) => x.category === label && x.images[0]);
    if (p) tiles.push({ label, handle: p.handle, image: p.images[0].url, alt: label[0].toUpperCase() + label.slice(1) });
  }
  return tiles;
}

export const FLOWER_REMINDERS = [
  'tap the flower above for a little Gaurgem reminder',
  'Gaurgem reminder: bloom at your own sweet pace.',
  'Gaurgem reminder: wear the good gold on an ordinary Tuesday.',
  'Gaurgem reminder: small joys collect like charms on a chain.',
  'Gaurgem reminder: take your dreams seriously and your bad days lightly.',
];

export function getProductByHandle(handle: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.handle === handle);
}
