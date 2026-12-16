/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: import.meta.dirname,
  },
  images: {
    // AVIF first: usually smaller than WebP; browsers without it get WebP
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/resume.pdf",
        headers: [
          // Reachable from the site's Resume button, but kept out of search results
          { key: "X-Robots-Tag", value: "noindex" },
          // Open in the browser, and save under a useful name if downloaded
          { key: "Content-Disposition", value: 'inline; filename="Saarang Anand Resume.pdf"' },
        ],
      },
    ];
  },
};

export default nextConfig;
