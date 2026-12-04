import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  experimental: {
    // Phosphor ships one module per icon behind a barrel; rewrite the barrel
    // to direct imports so only the glyphs this site uses are bundled.
    optimizePackageImports: ["@phosphor-icons/react"],
  },
};

export default config;
