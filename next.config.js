/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.mayankgandhi.com',
      },
    ],
  },
  // The home page is the static phone portfolio in public/phone.
  // Remove this rule to bring back src/app/(home)/page.tsx.
  async rewrites() {
    return {
      beforeFiles: [{ source: '/', destination: '/phone/index.html' }],
    }
  },
}

export default nextConfig
