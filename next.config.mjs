/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/mashi',
  assetPrefix: '/mashi',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};
export default nextConfig;
