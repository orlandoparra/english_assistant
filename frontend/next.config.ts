import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Calidades permitidas para el optimizador (la foto del hero usa 90)
    qualities: [75, 90],
    // Permite query strings (?v=2) en imágenes locales para forzar la
    // actualización de la caché al reemplazar un archivo con el mismo nombre.
    localPatterns: [
      {
        pathname: "/images/**",
        search: "",
      },
      {
        pathname: "/images/**",
        search: "v=:version*",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
