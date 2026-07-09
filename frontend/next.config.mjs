/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'http', hostname: 'localhost' },
      // Add your production API/CDN hostname here once deployed, e.g.:
      // { protocol: 'https', hostname: 'cms-api.yourdomain.com' },
    ],
  },
};

export default nextConfig;
