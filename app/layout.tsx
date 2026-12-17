import type { Metadata } from 'next';
import { Archivo, Gelasio, Proza_Libre, Fragment_Mono } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/components/StoreProvider';
import { fetchStorefrontProducts } from '@/lib/shopify';

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

const gelasio = Gelasio({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-gelasio',
  display: 'swap',
});

const prozaLibre = Proza_Libre({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-proza',
  display: 'swap',
});

const fragmentMono = Fragment_Mono({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-fragment-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Gaurgem Jewellery — Playful Keepsakes & Editorial Adornments',
  description:
    'Hand-finished floral hoops, enamel charms, and sunlit signets made to collect like postcards.',
  icons: {
    icon: '/assets/aistudio/screen_4459c5cc.jpeg',
  },
  openGraph: {
    title: 'Gaurgem Jewellery — Playful Keepsakes & Editorial Adornments',
    description:
      'Hand-finished floral hoops, enamel charms, and sunlit signets made to collect like postcards.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gaurgem Jewellery — Playful Keepsakes & Editorial Adornments',
    description:
      'Hand-finished floral hoops, enamel charms, and sunlit signets made to collect like postcards.',
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const products = await fetchStorefrontProducts();
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${gelasio.variable} ${prozaLibre.variable} ${fragmentMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-brand-green text-forest-ink font-body antialiased min-h-screen flex flex-col"
      >
        <StoreProvider products={products}>{children}</StoreProvider>
      </body>
    </html>
  );
}
