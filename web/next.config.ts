import type { NextConfig } from "next";

const staticExport = process.env.STATIC_EXPORT === "true";

const nextConfig: NextConfig = staticExport
  ? {
      output: "export",
      trailingSlash: true,
      images: { unoptimized: true },
    }
  : {
      async redirects() {
        return [{ source: "/", destination: "/en", permanent: false }];
      },
      images: { qualities: [85] },
    };

export default nextConfig;
