# AESA Developers

Static Astro site for Vercel. Build output is written to `dist/`.

## Local preview

```sh
npm install
npm run dev
```

To check the production output locally:

```sh
npm run build
npm run preview
```

## Deploy to Vercel

Import this repository into Vercel and use the Astro framework preset. The included `vercel.json` sets `npm install`, `npm run build`, and `dist` as the output directory.

Set `SITE_URL` in Vercel Project Settings to the production origin, for example `https://www.example.com`. If it is unset, the build uses Vercel’s `VERCEL_PROJECT_PRODUCTION_URL` when available. This value supplies canonical links, Open Graph URLs, and sitemap URLs. The project does not include a Netlify configuration.
