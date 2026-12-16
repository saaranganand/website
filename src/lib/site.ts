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
export const siteTitle = "Saarang Anand";
export const siteDescription = "Computer Science Honours student at SFU and full stack software engineer. Passionate about building efficient systems and automating repetitive tasks.";

export const socialLinks = [
  {
    title: "GitHub",
    href: "https://github.com/saaranganand",
  },
  {
    title: "LinkedIn",
    href: "https://www.linkedin.com/in/saaranganand/",
  },
  {
    title: "Google Scholar",
    href: "https://scholar.google.com/citations?user=VsWf8CkAAAAJ&hl=en"
  }
];
