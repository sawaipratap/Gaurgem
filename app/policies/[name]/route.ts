import { NextResponse } from 'next/server';
import { getShopifyConfig } from '@/lib/shopify';

// /policies/privacy, /policies/terms, /policies/refund, /policies/shipping
// Sends the visitor to the policy written in Shopify admin (Settings → Policies).
const FIELD: Record<string, string> = {
  privacy: 'privacyPolicy',
  terms: 'termsOfService',
  refund: 'refundPolicy',
  shipping: 'shippingPolicy',
};

export async function GET(req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const home = new URL('/', req.url);
  const field = FIELD[name];
  const { storeDomain, storefrontToken, isConnected } = getShopifyConfig();
  if (!field || !isConnected) return NextResponse.redirect(home);
  try {
    const res = await fetch(`https://${storeDomain}/api/2025-01/graphql.json`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': storefrontToken },
      body: JSON.stringify({ query: `{ shop { ${field} { url } } }` }),
      next: { revalidate: 300 },
    });
    const url = (await res.json())?.data?.shop?.[field]?.url as string | undefined;
    if (url && url.startsWith('https://')) return NextResponse.redirect(url);
  } catch {
    // fall through to the home page
  }
  return NextResponse.redirect(home);
}
