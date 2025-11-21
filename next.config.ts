import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    // allow next/image to load images from Wikimedia Commons
    domains: ["upload.wikimedia.org"],
  },
};

export default nextConfig;
