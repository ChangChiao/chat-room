import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Keep Next.js from picking up lockfiles in parent directories
    root: __dirname,
  },
};

export default nextConfig;
