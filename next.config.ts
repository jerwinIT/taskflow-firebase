/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export so the build output can be served directly by Firebase Hosting
  output: "export",
  images: { unoptimized: true },
  // Produces /login/index.html instead of /login.html, which Firebase
  // Hosting resolves automatically as a clean URL — no rewrite needed.
  trailingSlash: true,
};

module.exports = nextConfig;
