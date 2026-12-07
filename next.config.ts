import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Blog oculto hasta tener artículos propios.
  async redirects() {
    return [
      { source: "/blog", destination: "/", permanent: false },
      // Rutas antiguas de los íconos.
      { source: "/icon.png", destination: "/icon-192.png", permanent: true },
      { source: "/apple-icon.png", destination: "/apple-touch-icon.png", permanent: true },
    ];
  },
};

export default nextConfig;
