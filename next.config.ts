import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Image optimisation is ON. Next serves AVIF/WebP at the right size per
  // device, which is usually the single biggest win on an image-heavy
  // marketing site. (The template previously set `unoptimized: true`, which
  // shipped full-size JPEGs to phones.)
  images: {
    formats: ["image/avif", "image/webp"],
    // Local files in /public need no remotePatterns. If you later load images
    // from a CMS or CDN, whitelist the host here.
  },

  // Don't advertise the framework version.
  poweredByHeader: false,

  compress: true,

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
