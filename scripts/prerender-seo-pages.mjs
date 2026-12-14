import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildStructuredData,
  getCanonicalUrl,
  siteName,
  siteRoutes,
  socialImage,
  socialImageAlt,
} from '../src/config/siteSeo.js';
import { siteOrigin } from '../src/config/siteOrigin.js';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDirectory, '..');
const outputDirectory = path.join(projectRoot, 'dist');
const template = await readFile(path.join(outputDirectory, 'index.html'), 'utf8');

const escapeAttribute = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const replaceOrInsert = (html, pattern, replacement) => {
  if (pattern.test(html)) return html.replace(pattern, replacement);
  return html.replace('</head>', `    ${replacement}\n  </head>`);
};

const replaceMeta = (html, attribute, name, content) => {
  const escapedName = escapeRegExp(name);
  const pattern = new RegExp(`<meta\\s+[^>]*\\b${attribute}="${escapedName}"[^>]*\\/?>`, 'i');
  const replacement = `<meta ${attribute}="${name}" content="${escapeAttribute(content)}" />`;
  return replaceOrInsert(html, pattern, replacement);
};

const renderPage = (routeId, page) => {
  let html = template.replace(/<title>[\s\S]*?<\/title>/i, `<title>${page.title}</title>`);
  if (routeId !== 'inicio') {
    html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*\/?>/gi, '');
  }
  html = replaceMeta(html, 'name', 'description', page.description);
  if (page.keywords) {
    html = replaceMeta(html, 'name', 'keywords', page.keywords);
  }
  html = replaceMeta(html, 'name', 'robots', page.indexable ? 'index, follow' : 'noindex, follow');

  const canonical = `<link rel="canonical" href="${getCanonicalUrl(routeId)}" />`;
  html = replaceOrInsert(html, /<link\s+rel="canonical"[^>]*\/?>/i, canonical);
  const hreflang = `<link rel="alternate" hreflang="es-SV" href="${getCanonicalUrl(routeId)}" />`;
  html = replaceOrInsert(html, /<link\s+rel="alternate"\s+hreflang="es-SV"[^>]*\/?>/i, hreflang);

  const metaTags = [
    ['property', 'og:type', 'website'],
    ['property', 'og:locale', 'es_SV'],
    ['property', 'og:site_name', siteName],
    ['property', 'og:title', page.title],
    ['property', 'og:description', page.description],
    ['property', 'og:url', getCanonicalUrl(routeId)],
    ['property', 'og:image', socialImage],
    ['property', 'og:image:alt', socialImageAlt],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', page.title],
    ['name', 'twitter:description', page.description],
    ['name', 'twitter:image', socialImage],
  ];

  for (const [attribute, name, content] of metaTags) {
    html = replaceMeta(html, attribute, name, content);
  }

  const structuredData = `<script type="application/ld+json">${JSON.stringify(buildStructuredData(routeId))}</script>`;
  html = replaceOrInsert(
    html,
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    structuredData
  );
  return html;
};

for (const [routeId, page] of Object.entries(siteRoutes)) {
  const html = renderPage(routeId, page);
  const outputPath =
    routeId === 'inicio'
      ? path.join(outputDirectory, 'index.html')
      : path.join(outputDirectory, page.path.slice(1), 'index.html');

  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html, 'utf8');
}

const sitemapUrls = Object.entries(siteRoutes)
  .filter(([, page]) => page.indexable)
  .map(
    ([routeId]) =>
      `  <url>\n    <loc>${getCanonicalUrl(routeId)}</loc>\n  </url>`
  );
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapUrls,
  '</urlset>',
  '',
].join('\n');

await writeFile(path.join(outputDirectory, 'sitemap.xml'), sitemap, 'utf8');
await writeFile(
  path.join(outputDirectory, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`,
  'utf8'
);
console.log(`Generated SEO pages and sitemap for ${sitemapUrls.length} indexable routes.`);
