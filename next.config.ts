// Based on my task 2.2 and layout of 1
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    //Had unoptimized = true for the before photo
    remotePatterns: [
      {
        protocol: "https",
        // my bunny.net 
        hostname: "storageassignment.b-cdn.net",
      },
    ],
    formats: ["image/avif", "image/webp"], // Standard it seems for avif first
  },
};

export default nextConfig;