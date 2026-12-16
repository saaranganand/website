# Personal website

Source for Saarang Anand's portfolio: a single page covering projects, experience, background and contact details.

Built with [Next.js](https://nextjs.org/) (App Router), React, TypeScript and [Tailwind CSS](https://tailwindcss.com/), and hosted on [Vercel](https://vercel.com/).

## Running it locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serves the production build |
| `npm run lint` | ESLint, with the Next.js and TypeScript rules |

## Editing content

Most content is plain data at the top of each section file, so updating the site rarely means touching markup.

| To change | Edit |
| --- | --- |
| Name, page title, description, social links | `src/lib/site.ts` |
| Status badge under the hero photo | `AVAILABLE` in `src/sections/Hero.tsx` |
| Projects | `portfolioProjects` in `src/sections/Projects.tsx` |
| Jobs, research and leadership | `experiences` and `leadership` in `src/sections/Experience.tsx` |
| Toolbox, reading list, hobbies and awards | the lists at the top of `src/sections/About.tsx` |
| Current job shown to search engines | `personJsonLd` in `src/app/page.tsx` |
| Link preview image | replace `src/app/opengraph-image.png` (1200 × 630) and its `.alt.txt` |

Photos and screenshots live in `src/assets/images`, and toolbox logos in `src/assets/icons`. A toolbox logo can be any SVG: it's drawn as a white silhouette whatever its colours.

## Project structure

```
src/
  app/          layout, page and metadata files (icons, share image, robots.txt, sitemap)
  sections/     one component per section of the page
  components/   shared pieces: cards, toolbox strip, book stack, floating hobbies, icons
  lib/site.ts   site-wide facts used by the metadata, sitemap and footer
  assets/       images and logos
```

## Deployment

The site's public address comes from Vercel's `VERCEL_PROJECT_PRODUCTION_URL`, which is set at build time. It feeds the canonical link, the sitemap, `robots.txt` and the link preview tags. Builds outside Vercel fall back to `http://localhost:3000`.
