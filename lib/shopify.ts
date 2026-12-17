import { PRODUCTS, ProductCategory, ProductItem } from './catalog';

export interface ShopifyConfig {
  storeDomain: string;
  storefrontToken: string;
  isConnected: boolean;
}

export function getShopifyConfig(): ShopifyConfig {
  const storeDomain = (process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || '').trim();
  const storefrontToken = (process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN || '').trim();
  return {
    storeDomain,
    storefrontToken,
    isConnected: Boolean(storeDomain && storefrontToken),
  };
}

const QUERY = `
  query GaurgemProducts {
    products(first: 100) {
      nodes {
        id
        handle
        title
        description
        productType
        tags
        collections(first: 5) { nodes { title handle } }
        images(first: 5) { nodes { url altText } }
        variants(first: 20) {
          nodes {
            id
            title
            availableForSale
            price { amount }
            compareAtPrice { amount }
          }
        }
      }
    }
  }
`;

interface ShopifyNode {
  id: string;
  handle: string;
  title: string;
  description: string;
  productType: string;
  tags: string[];
  collections: { nodes: { title: string; handle: string }[] };
  images: { nodes: { url: string; altText: string | null }[] };
  variants: {
    nodes: {
      id: string;
      title: string;
      availableForSale: boolean;
      price: { amount: string };
      compareAtPrice: { amount: string } | null;
    }[];
  };
}

function inferCategory(node: ShopifyNode): ProductCategory {
  const text = `${node.productType} ${node.tags.join(' ')} ${node.title}`.toLowerCase();
  if (/ear[\s-]?ring|hoop|stud|jhumk/.test(text)) return 'earrings';
  if (/bracelet|bangle|anklet/.test(text)) return 'bracelets';
  if (/necklace|chain|pendant|choker/.test(text)) return 'necklaces';
  if (/\bring|signet/.test(text)) return 'rings';
  return 'earrings';
}

function mapNode(node: ShopifyNode): ProductItem {
  // Local catalog entry (matched by handle) supplies copy Shopify doesn't hold: care, badges, shipping.
  const local = PRODUCTS.find((p) => p.handle === node.handle);
  const category = local?.category ?? inferCategory(node);
  const variants = node.variants.nodes;
  const first = variants[0];
  const price = first ? Math.round(Number(first.price.amount)) : (local?.priceInr ?? 0);
  const compare = first?.compareAtPrice ? Math.round(Number(first.compareAtPrice.amount)) : undefined;
  const save = compare && compare > price ? `Save ${Math.round(((compare - price) / compare) * 100)}%` : undefined;

  return {
    id: node.id,
    handle: node.handle,
    category,
    categoryLabel: (node.productType || local?.categoryLabel || category).toLowerCase(),
    // Skip Shopify's built-in "Home page" collection; it's not a meaningful label.
    collectionName:
      node.collections.nodes.find((c) => c.handle !== 'frontpage')?.title || local?.collectionName || 'The Bloom Avenue Drop',
    title: node.title,
    shortTitle: node.title,
    priceInr: price,
    compareAtPriceInr: compare,
    saveBadge: save,
    badge: local?.badge,
    description: node.description || local?.description || '',
    materialsCare: local?.materialsCare || 'Care details coming soon.',
    shippingInfo: local?.shippingInfo || 'Dispatched within 24 hours with free gift wrapping.',
    images:
      node.images.nodes.length > 0
        ? node.images.nodes.map((img) => ({ url: img.url, alt: img.altText || node.title }))
        : (local?.images ?? [{ url: '/assets/stock/flower-sticker.jpg', alt: node.title }]),
    variants:
      variants.length > 0
        ? variants.map((v) => ({
            id: v.id,
            label: v.title === 'Default Title' ? 'Standard' : v.title,
            shopifyVariantId: v.id,
            priceDeltaInr: Math.round(Number(v.price.amount)) - price,
          }))
        : (local?.variants ?? []),
  };
}

/**
 * Loads the whole catalog from the Shopify Storefront API (product images come from
 * Shopify's CDN). Without credentials it returns the local sample catalog for development.
 */
export async function fetchStorefrontProducts(): Promise<ProductItem[]> {
  const { storeDomain, storefrontToken, isConnected } = getShopifyConfig();
  if (!isConnected) return PRODUCTS;

  // Connected: only ever show real store data. Failures throw (a deploy fails loudly, and a
  // later revalidation keeps serving the last good page) instead of showing fake products.
  const res = await fetch(`https://${storeDomain}/api/2025-01/graphql.json`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': storefrontToken,
    },
    body: JSON.stringify({ query: QUERY }),
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`Shopify Storefront API responded ${res.status}. Check the store domain and token.`);
  const json = await res.json();
  if (json?.errors?.length) throw new Error(`Shopify Storefront API error: ${json.errors[0]?.message}`);
  const nodes: ShopifyNode[] = json?.data?.products?.nodes ?? [];
  return nodes.filter((n) => n.variants.nodes.length > 0).map(mapNode);
}
