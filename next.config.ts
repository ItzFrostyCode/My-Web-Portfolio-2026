import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The portfolio used to live at /projects — keep old links working.
  async redirects() {
    return [
      { source: "/projects", destination: "/portfolio", permanent: true },
      { source: "/projects/:id", destination: "/portfolio/:id", permanent: true },
    ];
  },
  images: {
    // Next 16 requires an allowlist. 75 = default, 90 = large project/hero screenshots.
    qualities: [75, 90],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
