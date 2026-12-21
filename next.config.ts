import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // AVIF d'abord (30 à 50 % plus léger que le WebP), WebP pour les navigateurs anciens
    formats: ["image/avif", "image/webp"],
    // 75 par défaut ; 90 pour les grandes photos d'en-tête (quality={90})
    qualities: [75, 90],
    // Plafond à 2560 px : au-delà, le gain de netteté est nul et le décodage coûte cher au défilement
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2560],
  },
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
