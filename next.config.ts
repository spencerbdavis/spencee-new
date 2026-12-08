import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server bundle for the Docker image (see Dockerfile).
  output: "standalone",
  outputFileTracingRoot: process.cwd(),
  images: {
    formats: ["image/webp"],
  },
};

export default nextConfig;
