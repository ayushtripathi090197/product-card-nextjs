/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.pickfu.com",
      },
    ],
  },
};

export default nextConfig;
