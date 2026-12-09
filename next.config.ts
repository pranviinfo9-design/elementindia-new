import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion", "react-icons"],
  },
  // Pin Turbopack root to this app folder (avoids parent-workspace inference issues)
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
