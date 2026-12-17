import { PRODUCTS, ProductItem } from './catalog';

export interface ShopifyConfig {
  storeDomain: string;
  storefrontToken: string;
  isConnected: boolean;
}

export function getShopifyConfig(): ShopifyConfig {
  const storeDomain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || '';
  const storefrontToken = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN || '';
  return {
    storeDomain,
    storefrontToken,
    isConnected: Boolean(storeDomain && storefrontToken),
  };
}

/**
 * Queries the Shopify Storefront GraphQL API if a handle & token are configured,
 * otherwise returns the local Gaurgem storefront catalog seamlessly.
 */
export async function fetchStorefrontProducts(): Promise<ProductItem[]> {
  const { storeDomain, storefrontToken, isConnected } = getShopifyConfig();
  if (!isConnected) {
    return PRODUCTS;
  }

  try {
    const endpoint = `https://${storeDomain}/api/2025-01/graphql.json`;
    const query = `
      query GaurgemProducts {
        products(first: 12) {
          edges {
            node {
              id
              handle
              title
              description
              productType
              images(first: 3) {
                edges {
                  node {
                    url
                    altText
                  }
                }
              }
              variants(first: 5) {
                edges {
                  node {
                    id
                    title
                    price {
                      amount
                    }
                    compareAtPrice {
                      amount
                    }
                  }
                }
              }
            }
          }
        }
      }
    `;

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': storefrontToken,
      },
      body: JSON.stringify({ query }),
      next: { revalidate: 60 },
    });

    if (!res.ok) return PRODUCTS;
    const json = await res.json();
    const edges = json?.data?.products?.edges;
    if (!Array.isArray(edges) || edges.length === 0) return PRODUCTS;

    return edges.map(({ node }: { node: Record<string, unknown> }, idx: number) => {
      const fallback = PRODUCTS[idx % PRODUCTS.length];
      const variantsEdges = (node.variants as { edges: { node: Record<string, unknown> }[] })?.edges || [];
      const firstVariant = variantsEdges[0]?.node;
      const priceObj = firstVariant?.price as { amount?: string } | undefined;
      const compareObj = firstVariant?.compareAtPrice as { amount?: string } | undefined;
      const imageEdges = (node.images as { edges: { node: { url: string; altText?: string } }[] })?.edges || [];

      return {
        ...fallback,
        id: String(node.id || fallback.id),
        handle: String(node.handle || fallback.handle),
        title: String(node.title || fallback.title),
        shortTitle: String(node.title || fallback.shortTitle),
        description: String(node.description || fallback.description),
        priceInr: priceObj?.amount ? Math.round(Number(priceObj.amount)) : fallback.priceInr,
        compareAtPriceInr: compareObj?.amount ? Math.round(Number(compareObj.amount)) : fallback.compareAtPriceInr,
        images:
          imageEdges.length > 0
            ? imageEdges.map((img) => ({
                url: img.node.url,
                alt: img.node.altText || String(node.title || fallback.title),
              }))
            : fallback.images,
        variants:
          variantsEdges.length > 0
            ? variantsEdges.map((v) => ({
                id: String(v.node.id),
                label: String(v.node.title || 'Standard'),
                shopifyVariantId: String(v.node.id),
              }))
            : fallback.variants,
      };
    });
  } catch {
    return PRODUCTS;
  }
}
