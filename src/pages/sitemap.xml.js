import { editions } from '../data/editions/index.js';

export function GET(context) {
  const base = String(context.site).replace(/\/$/, '');
  const urls = [
    { loc: `${base}/`, lastmod: editions[0].date },
    { loc: `${base}/sobre/`, lastmod: editions[0].date },
    ...editions.map((e) => ({ loc: `${base}/edicoes/${e.slug}/`, lastmod: e.date })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
