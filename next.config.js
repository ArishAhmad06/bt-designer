const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Production-ready optimizations
  swcMinify: true,
  // Enable production compiler experiments
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // Optimize images
  images: {
    domains: ['images.unsplash.com', 'picsum.photos'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Experimental features for production
  experimental: {
    optimizePackageImports: ['framer-motion', 'lucide-react'],
  },
  // Output settings
  output: 'standalone',
};

module.exports = nextConfig;