import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { hostname: 'lh3.googleusercontent.com' },
      { hostname: 'cdn.sanity.io' },
      { hostname: 'images.unsplash.com' },
    ],
  },
}

export default nextConfig
