import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  // Keep production builds from overwriting assets used by a running dev server.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  images: { remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }] },
};
export default nextConfig;
