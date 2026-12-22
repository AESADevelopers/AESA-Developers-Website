export const prerender = true;

const siteUrl = process.env.SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined);
const routes = ['', 'about', 'services', 'projects', 'contact', 'privacy', 'terms'];

export function GET() {
  const urls = siteUrl
    ? routes.map((route) => `  <url><loc>${new URL(route ? `/${route}` : '/', siteUrl).href}</loc></url>`).join('\n')
    : '';
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
