import type { NextConfig } from "next";

if (process.env.STATIC_EXPORT === "true") {
  throw new Error("Static export is not supported by the Sanity-backed catalog or Studio. Use the Node.js deployment.");
}

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/", destination: "/en", permanent: false }];
  },
  images: {
    qualities: [85],
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/f4xrll3y/clg-development/**" }],
  },
};

export default nextConfig;
