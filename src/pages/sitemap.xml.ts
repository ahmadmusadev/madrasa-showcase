import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const origin = site ? site.origin : 'https://ahmadmusadev.github.io';
  const base = '/madrasa-showcase';

  const staticPaths = ['/', '/demo', '/pricing', '/terms', '/feedback'];
  const entries = (await getCollection('tabs'))
    .filter((entry) => entry.data.slug !== 'ai-ustad')
    .sort((a, b) => a.data.order - b.data.order);

  const tabPaths = entries.map((entry) => `/tabs/${entry.data.slug}`);
  const allUrls = [...staticPaths, ...tabPaths].map((p) => {
    const clean = p === '/' ? '/' : p;
    return `${origin}${base}${clean}`;
  });

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
};
