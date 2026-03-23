import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /* Avoid sharp / image-optimizer failures on some machines (blank or 500 on /_next/image) */
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
