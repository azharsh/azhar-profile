/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath: "/azhar-profile",
  assetPrefix: "/azhar-profile/",
};

export default nextConfig;
