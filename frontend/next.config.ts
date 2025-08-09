/** @type {import('next').NextConfig} */
const nextConfig = {
  // i18n configuration is not supported in App Router
  // Using [lng] dynamic route instead
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;