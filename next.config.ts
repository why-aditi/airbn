import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Local /photos are large JPEGs; allow a couple of quality steps
  // (v16 defaults images.qualities to [75] only).
  images: {
    qualities: [60, 75, 90],
  },
};

export default nextConfig;
