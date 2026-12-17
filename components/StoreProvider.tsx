'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { BRAND_ASSETS, PRODUCTS, ProductItem } from '@/lib/catalog';
import { getShopifyConfig } from '@/lib/shopify';

export type CurrencyCode = 'INR' | 'USD' | 'GBP';

export interface CartItem {
  productId: string;
  handle: string;
  title: string;
  variantLabel: string;
  shopifyVariantId: string;
  unitPriceInr: number;
  quantity: number;
  image: string;
}

export interface OrderRecord {
  id: string;
  dateLabel: string;
  status: 'In Transit' | 'Delivered' | 'Confirmed';
  expectedArrival: string;
  email: string;
  shippingAddress: string;
  shippingMethod: string;
  paymentMethod: string;
  giftNote?: string;
  promoCode?: string;
  discountInr: number;
  shippingInr: number;
  totalInr: number;
  items: CartItem[];
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  tier: string;
  avatar: string;
  addressLabel: string;
  street: string;
  city: string;
  pinCode: string;
}

export interface UserPreferences {
  notifyOrders: boolean;
  notifyDrops: boolean;
  notifyBirthday: boolean;
  currency: CurrencyCode;
  shippingRegion: 'India' | 'United States' | 'United Kingdom';
}

export interface LoveNote {
  id: string;
  name: string;
  message: string;
  createdAt: string;
}

interface StoreContextValue {
  products: ProductItem[];
  cart: CartItem[];
  giftNote: string;
  setGiftNote: (note: string) => void;
  wishlist: string[];
  orders: OrderRecord[];
  latestOrder: OrderRecord;
  profile: UserProfile;
  preferences: UserPreferences;
  loveNotes: LoveNote[];
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  bagCount: number;
  cartSubtotalInr: number;
  addToCart: (product: ProductItem, variantLabel?: string, qty?: number, openDrawer?: boolean) => void;
  updateCartQuantity: (handle: string, variantLabel: string, qty: number) => void;
  removeFromCart: (handle: string, variantLabel: string) => void;
  clearCart: () => void;
  toggleWishlist: (handle: string) => void;
  isWishlisted: (handle: string) => boolean;
  placeOrder: (payload: {
    name: string;
    email: string;
    street: string;
    city: string;
    pinCode: string;
    shippingMethod: 'express' | 'cod';
    paymentMethod: 'upi' | 'card' | 'cod';
    promoCode?: string;
    discountInr: number;
    shippingInr: number;
    totalInr: number;
  }) => OrderRecord;
  reorderItems: (order: OrderRecord) => void;
  updateProfile: (partial: Partial<UserProfile>) => void;
  updatePreferences: (partial: Partial<UserPreferences>) => void;
  addLoveNote: (name: string, message: string) => void;
  resetDemoSession: () => void;
  formatPrice: (amountInr: number, compact?: boolean) => string;
}

const DEFAULT_CART: CartItem[] = [
  {
    productId: PRODUCTS[0].id,
    handle: PRODUCTS[0].handle,
    title: PRODUCTS[0].shortTitle,
    variantLabel: '18k Gold Vermeil',
    shopifyVariantId: PRODUCTS[0].variants[0].shopifyVariantId,
    unitPriceInr: 1499,
    quantity: 1,
    image: BRAND_ASSETS.petalHoops,
  },
  {
    productId: PRODUCTS[1].id,
    handle: PRODUCTS[1].handle,
    title: PRODUCTS[1].shortTitle,
    variantLabel: 'Standard 6.5 in',
    shopifyVariantId: PRODUCTS[1].variants[0].shopifyVariantId,
    unitPriceInr: 1199,
    quantity: 1,
    image: BRAND_ASSETS.cherryBracelet,
  },
];

const DEFAULT_ORDERS: OrderRecord[] = [
  {
    id: 'GG-4821',
    dateLabel: 'Nov 30',
    status: 'In Transit',
    expectedArrival: 'Dec 3–5',
    email: 'priya.sharma@gmail.com',
    shippingAddress: '42 Rosemead Lane, Indiranagar, Bengaluru 560038',
    shippingMethod: 'Prepaid Express (2–4 days)',
    paymentMethod: 'UPI / GPay',
    discountInr: 0,
    shippingInr: 0,
    totalInr: 2698,
    items: DEFAULT_CART,
  },
  {
    id: 'GG-4109',
    dateLabel: 'Oct 14',
    status: 'Delivered',
    expectedArrival: 'Oct 18',
    email: 'priya.sharma@gmail.com',
    shippingAddress: '42 Rosemead Lane, Indiranagar, Bengaluru 560038',
    shippingMethod: 'Prepaid Express (2–4 days)',
    paymentMethod: 'Card',
    discountInr: 0,
    shippingInr: 0,
    totalInr: 2299,
    items: [
      {
        productId: PRODUCTS[2].id,
        handle: PRODUCTS[2].handle,
        title: PRODUCTS[2].shortTitle,
        variantLabel: '18 in Everyday',
        shopifyVariantId: PRODUCTS[2].variants[1].shopifyVariantId,
        unitPriceInr: 2299,
        quantity: 1,
        image: BRAND_ASSETS.charmNecklace,
      },
    ],
  },
];

const DEFAULT_PROFILE: UserProfile = {
  name: 'Priya Sharma',
  email: 'priya.sharma@gmail.com',
  phone: '+91 98450 11223',
  tier: 'Bloom Club Member',
  avatar: BRAND_ASSETS.priyaAvatar,
  addressLabel: 'Home — Bengaluru',
  street: '42 Rosemead Lane, Indiranagar',
  city: 'Bengaluru',
  pinCode: '560038',
};

const DEFAULT_PREFERENCES: UserPreferences = {
  notifyOrders: true,
  notifyDrops: true,
  notifyBirthday: false,
  currency: 'INR',
  shippingRegion: 'India',
};

const STORAGE_KEY = 'gaurgem_storefront_v1';

// With a real Shopify store the bag starts empty (demo items have no real variants there).
const INITIAL_CART: CartItem[] = getShopifyConfig().isConnected ? [] : DEFAULT_CART;

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({
  children,
  products = PRODUCTS,
}: {
  children: React.ReactNode;
  products?: ProductItem[];
}) {
  const [hydrated, setHydrated] = useState(false);
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);
  const [giftNote, setGiftNote] = useState('');
  const [wishlist, setWishlist] = useState<string[]>(['sunburst-pink-signet']);
  const [orders, setOrders] = useState<OrderRecord[]>(DEFAULT_ORDERS);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [preferences, setPreferences] = useState<UserPreferences>(DEFAULT_PREFERENCES);
  const [loveNotes, setLoveNotes] = useState<LoveNote[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed.cart)) {
            if (getShopifyConfig().isConnected) {
              const valid = new Set(products.flatMap((p) => p.variants.map((v) => v.shopifyVariantId)));
              setCart((parsed.cart as CartItem[]).filter((i) => valid.has(i.shopifyVariantId)));
            } else {
              setCart(parsed.cart);
            }
          }
          if (typeof parsed.giftNote === 'string') setGiftNote(parsed.giftNote);
          if (Array.isArray(parsed.wishlist)) setWishlist(parsed.wishlist);
          if (Array.isArray(parsed.orders) && parsed.orders.length > 0) setOrders(parsed.orders);
          if (parsed.profile) setProfile({ ...DEFAULT_PROFILE, ...parsed.profile });
          if (parsed.preferences) setPreferences({ ...DEFAULT_PREFERENCES, ...parsed.preferences });
          if (Array.isArray(parsed.loveNotes)) setLoveNotes(parsed.loveNotes);
        }
      } catch {
        // Ignore malformed storage
      } finally {
        if (active) setHydrated(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          cart,
          giftNote,
          wishlist,
          orders,
          profile,
          preferences,
          loveNotes,
        })
      );
    } catch {
      // Ignore quota errors
    }
  }, [hydrated, cart, giftNote, wishlist, orders, profile, preferences, loveNotes]);

  const bagCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const cartSubtotalInr = useMemo(
    () => cart.reduce((acc, item) => acc + item.unitPriceInr * item.quantity, 0),
    [cart]
  );

  const addToCart = (
    product: ProductItem,
    variantLabel?: string,
    qty = 1,
    openDrawer = true
  ) => {
    const selectedVariant =
      product.variants.find((v) => v.label === variantLabel) || product.variants[0];
    const unitPrice = product.priceInr + (selectedVariant.priceDeltaInr || 0);

    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.handle === product.handle && item.variantLabel === selectedVariant.label
      );
      if (existingIdx > -1) {
        return prev.map((item, idx) =>
          idx === existingIdx ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          handle: product.handle,
          title: product.shortTitle,
          variantLabel: selectedVariant.label,
          shopifyVariantId: selectedVariant.shopifyVariantId,
          unitPriceInr: unitPrice,
          quantity: qty,
          image: product.images[0]?.url || BRAND_ASSETS.petalHoops,
        },
      ];
    });
    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const updateCartQuantity = (handle: string, variantLabel: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(handle, variantLabel);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.handle === handle && item.variantLabel === variantLabel
          ? { ...item, quantity: qty }
          : item
      )
    );
  };

  const removeFromCart = (handle: string, variantLabel: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.handle === handle && item.variantLabel === variantLabel)
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setGiftNote('');
  };

  const toggleWishlist = (handle: string) => {
    setWishlist((prev) =>
      prev.includes(handle) ? prev.filter((h) => h !== handle) : [...prev, handle]
    );
  };

  const isWishlisted = (handle: string) => wishlist.includes(handle);

  const placeOrder: StoreContextValue['placeOrder'] = (payload) => {
    const orderNum = `GG-${Math.floor(4900 + Math.random() * 4900)}`;
    const now = new Date();
    const dateLabel = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const arrivalStart = new Date(now.getTime() + 3 * 86400000);
    const arrivalEnd = new Date(now.getTime() + 5 * 86400000);
    const expectedArrival = `${arrivalStart.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })}–${arrivalEnd.getDate()}`;

    const newOrder: OrderRecord = {
      id: orderNum,
      dateLabel,
      status: 'Confirmed',
      expectedArrival,
      email: payload.email,
      shippingAddress: `${payload.street}, ${payload.city} ${payload.pinCode}`,
      shippingMethod:
        payload.shippingMethod === 'express'
          ? 'Prepaid Express (2–4 days)'
          : 'Cash on Delivery Standard',
      paymentMethod:
        payload.paymentMethod === 'upi'
          ? 'UPI / GPay'
          : payload.paymentMethod === 'card'
          ? 'Card'
          : 'Cash on Delivery',
      giftNote: giftNote.trim() || undefined,
      promoCode: payload.promoCode,
      discountInr: payload.discountInr,
      shippingInr: payload.shippingInr,
      totalInr: payload.totalInr,
      items: cart.length > 0 ? cart : DEFAULT_CART,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setProfile((prev) => ({
      ...prev,
      name: payload.name,
      email: payload.email,
      street: payload.street,
      city: payload.city,
      pinCode: payload.pinCode,
    }));
    clearCart();
    return newOrder;
  };

  const reorderItems = (order: OrderRecord) => {
    setCart((prev) => {
      const next = [...prev];
      order.items.forEach((orderItem) => {
        const idx = next.findIndex(
          (i) => i.handle === orderItem.handle && i.variantLabel === orderItem.variantLabel
        );
        if (idx > -1) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + orderItem.quantity };
        } else {
          next.push({ ...orderItem });
        }
      });
      return next;
    });
  };

  const updateProfile = (partial: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...partial }));
  };

  const updatePreferences = (partial: Partial<UserPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...partial }));
  };

  const addLoveNote = (name: string, message: string) => {
    const newNote: LoveNote = {
      id: String(Date.now()),
      name: name.trim(),
      message: message.trim(),
      createdAt: 'Just now',
    };
    setLoveNotes((prev) => [newNote, ...prev].slice(0, 6));
  };

  const resetDemoSession = () => {
    setCart(INITIAL_CART);
    setGiftNote('');
    setWishlist(['sunburst-pink-signet']);
    setOrders(DEFAULT_ORDERS);
    setProfile(DEFAULT_PROFILE);
    setPreferences(DEFAULT_PREFERENCES);
    setLoveNotes([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const formatPrice = (amountInr: number, compact = false) => {
    if (preferences.currency === 'USD') {
      const usd = amountInr / 84;
      return `$${usd.toFixed(compact ? 0 : 2)}`;
    }
    if (preferences.currency === 'GBP') {
      const gbp = amountInr / 106;
      return `£${gbp.toFixed(compact ? 0 : 2)}`;
    }
    const formatted = Math.round(amountInr).toLocaleString('en-IN');
    return compact ? `RS. ${formatted}` : `RS. ${formatted}.00`;
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        giftNote,
        products,
        setGiftNote,
        wishlist,
        orders,
        latestOrder: orders[0] || DEFAULT_ORDERS[0],
        profile,
        preferences,
        loveNotes,
        isMenuOpen,
        setIsMenuOpen,
        isCartOpen,
        setIsCartOpen,
        bagCount,
        cartSubtotalInr,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        placeOrder,
        reorderItems,
        updateProfile,
        updatePreferences,
        addLoveNote,
        resetDemoSession,
        formatPrice,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
