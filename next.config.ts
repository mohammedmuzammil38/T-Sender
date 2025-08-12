/** @type {import('next').NextConfig} */
const nextConfig = {
  // Remove static export config for Vercel compatibility
  // distDir: "out",
  // output: "export",
  images: {
    unoptimized: true,
  },
  // basePath: "",
  // assetPrefix: "./",
  // trailingSlash: true,
}

module.exports = nextConfig