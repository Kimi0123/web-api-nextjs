import type { NextConfig } from "next";

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "object.pixocial.com",
      },
    ],
  },
};

export default nextConfig;
