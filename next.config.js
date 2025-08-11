/** @type {import('next').NextConfig} */
const nextConfig = {
  // Basic Next.js configuration
  reactStrictMode: true,

  // Disable image optimization for external resources
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
