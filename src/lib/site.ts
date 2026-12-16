// Facts about the site, shared by page metadata, the sitemap, robots.txt,
// structured data and the footer.

/**
 * The public address. Vercel supplies the production domain at build time
 * (a custom domain if one is set, otherwise the *.vercel.app one), the same
 * value Next.js itself falls back to; local builds use localhost.
 */
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : `http://localhost:${process.env.PORT ?? 3000}`;

export const siteName = "Saarang Anand";
export const siteTitle = "Saarang Anand | Software Engineer";
export const siteDescription =
  "Computer science student at SFU and software engineer with experience across the full stack. Passionate about writing clean, efficient software.";

export const socialLinks = [
  {
    title: "Github",
    href: "https://github.com/saaranganand",
  },
  {
    title: "LinkedIn",
    href: "https://www.linkedin.com/in/saaranganand/",
  },
  {
    title: "Instagram",
    href: "https://www.instagram.com/saarang_a/",
  },
];
