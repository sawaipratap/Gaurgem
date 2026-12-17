import { notFound } from 'next/navigation';
import { CollectionView } from '@/components/CollectionView';
import type { ProductCategory } from '@/lib/catalog';

const CATEGORIES: ProductCategory[] = ['earrings', 'bracelets', 'necklaces', 'rings'];

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category }));
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!CATEGORIES.includes(category as ProductCategory)) notFound();
  return <CollectionView category={category as ProductCategory} />;
}
