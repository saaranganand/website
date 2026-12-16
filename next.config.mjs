/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: import.meta.dirname,
  },
  images: {
    // AVIF first: usually smaller than WebP; browsers without it get WebP
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
