import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: '/garagedashboard',
  assetPrefix: '/garagedashboard/',
};

export default nextConfig;
