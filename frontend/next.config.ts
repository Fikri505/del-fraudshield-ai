import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Izinkan gambar dari domain eksternal jika diperlukan
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com', // avatar Google
      },
    ],
  },
  // Variabel environment yang aman di-expose ke browser
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
}

export default nextConfig
