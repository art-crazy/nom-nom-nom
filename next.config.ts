import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { agentUpgrade: 'security' },
  output: 'standalone',
  env: {
    NEXT_PUBLIC_ENV: process.env.NEXT_PUBLIC_ENV,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  poweredByHeader: false
};

export default nextConfig;
