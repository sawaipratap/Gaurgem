import { notFound } from 'next/navigation';
import { fetchStorefrontProducts } from '@/lib/shopify';
import { ProductDetailView } from '@/components/ProductDetailView';

export async function generateStaticParams() {
  const products = await fetchStorefrontProducts();
  return products.map((product) => ({ slug: product.handle }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const products = await fetchStorefrontProducts();
  const product = products.find((p) => p.handle === slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailView product={product} />;
}
