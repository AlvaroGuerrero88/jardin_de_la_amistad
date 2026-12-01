import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Blog oculto hasta tener artículos propios.
  async redirects() {
    return [{ source: "/blog", destination: "/", permanent: false }];
  },
};

export default nextConfig;
