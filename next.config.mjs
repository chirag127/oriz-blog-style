// Static export served by its own assets-only Worker at oriz.in/blog/style/.
// basePath here must equal assets.base_path in wrangler.jsonc. next/link adds it to every link.
export const BASE_PATH = '/blog/style';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: BASE_PATH,
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'recharts'],
  },
};

export default nextConfig;
