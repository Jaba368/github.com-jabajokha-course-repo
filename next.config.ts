import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Demo uses remote avatar placeholders; allow common image hosts.
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "i.pravatar.cc" },
      { protocol: "https", hostname: "api.dicebear.com" },
    ],
  },
};

export default nextConfig;
