'use server';

import { getShopifyConfig } from './shopify';

export interface CheckoutLine {
  variantId: string;
  quantity: number;
}

export type CheckoutResult = { ok: true; url: string } | { ok: false; error: string };

/**
 * Creates a Shopify cart through the Storefront API and returns its hosted checkout URL.
 * Payment, shipping rates, taxes and address collection all happen on Shopify's checkout.
 */
export async function createShopifyCheckout(input: {
  lines: CheckoutLine[];
  email?: string;
  giftNote?: string;
  promoCode?: string;
}): Promise<CheckoutResult> {
  const { storeDomain, storefrontToken, isConnected } = getShopifyConfig();
  if (!isConnected) return { ok: false, error: 'Shopify is not connected.' };

  const lines = input.lines
    .filter((l) => l.variantId.startsWith('gid://shopify/ProductVariant/') && l.quantity > 0)
    .map((l) => ({ merchandiseId: l.variantId, quantity: Math.min(99, Math.floor(l.quantity)) }));
  if (lines.length === 0) return { ok: false, error: 'Your bag has no items that can be checked out.' };

  const cartInput: Record<string, unknown> = { lines };
  if (input.email?.trim()) cartInput.buyerIdentity = { email: input.email.trim(), countryCode: 'IN' };
  if (input.giftNote?.trim()) cartInput.note = `Gift note: ${input.giftNote.trim().slice(0, 500)}`;
  if (input.promoCode?.trim()) cartInput.discountCodes = [input.promoCode.trim()];

  const query = `
    mutation CreateCart($input: CartInput!) {
      cartCreate(input: $input) {
        cart { checkoutUrl }
        userErrors { message }
      }
    }
  `;

  try {
    const res = await fetch(`https://${storeDomain}/api/2025-01/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': storefrontToken,
      },
      body: JSON.stringify({ query, variables: { input: cartInput } }),
      cache: 'no-store',
    });
    if (!res.ok) return { ok: false, error: 'Could not reach the store. Please try again.' };
    const json = await res.json();
    const payload = json?.data?.cartCreate;
    const url: string | undefined = payload?.cart?.checkoutUrl;
    if (url) return { ok: true, url };
    const msg: string | undefined = payload?.userErrors?.[0]?.message || json?.errors?.[0]?.message;
    return { ok: false, error: msg || 'Could not start checkout. Please try again.' };
  } catch {
    return { ok: false, error: 'Could not start checkout. Please try again.' };
  }
}
