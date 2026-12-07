import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Pages that exist as their own .astro files (everything else comes from the content collections).
const staticPaths = ['/', '/about-us/smile-gallery/', '/blog/', '/contact-us/', '/our-services/', '/request-appointment/'];

export const GET: APIRoute = async ({ site }) => {
  const pages = await getCollection('pages');
  const posts = await getCollection('blog');
  const entries = [
    ...staticPaths.map((path) => ({ path })),
    ...pages.map((p) => ({ path: `/${p.id}/` })),
    ...posts.map((p) => ({ path: `/${p.id}/`, lastmod: p.data.pubDate.toISOString().slice(0, 10) })),
  ].sort((a, b) => a.path.localeCompare(b.path));
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((e) => `  <url><loc>${new URL(e.path, site).href}</loc>${'lastmod' in e && e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
