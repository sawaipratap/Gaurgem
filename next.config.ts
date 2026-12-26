import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  // Lets other devices on the same Wi-Fi/LAN open the dev server (npm run dev:lan).
  allowedDevOrigins: ['192.168.1.17', '*.local'],
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.shopify.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // One canonical address: www.gaurgem.in -> gaurgem.in (keeps the path and query).
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{type: 'host', value: 'www.gaurgem.in'}],
        destination: 'https://gaurgem.in/:path*',
        permanent: true,
      },
    ];
  },
  transpilePackages: ['motion'],
  webpack: (config, {dev}) => {
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
