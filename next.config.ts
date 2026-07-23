import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin Turbopack root to this app folder (avoids parent-workspace inference issues)
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
