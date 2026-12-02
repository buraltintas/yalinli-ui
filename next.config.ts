import type { NextConfig } from "next";

// Arşiv sürümü: `next build` out/ klasörüne düz HTML üretir, sunucu yok.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false
};

export default nextConfig;
