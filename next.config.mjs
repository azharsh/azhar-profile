/** @type {import('next').NextConfig} */
const deploymentMode = process.env.NEXT_DEPLOY_MODE || "static";

if (!["static", "standalone"].includes(deploymentMode)) {
  throw new Error(`NEXT_DEPLOY_MODE harus "static" atau "standalone", diterima: ${deploymentMode}`);
}

const nextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: { unoptimized: true },
  output: "standalone",
};

export default nextConfig;
