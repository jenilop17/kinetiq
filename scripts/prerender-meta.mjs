#!/usr/bin/env node
/**
 * Post-build SEO pass for the KINETIQ multi-page SPA.
 *
 * Vite outputs a single index.html. This script clones it into a static HTML file for
 * every known route (e.g. dist/work/aurelia/index.html), injects route-specific
 * title / description / canonical / Open Graph / Twitter / JSON-LD tags, and writes
 * 404.html, sitemap.xml and robots.txt.
 *
 * Works with any base path (GitHub Pages project site, root domain, Vercel, Netlify).
 * Route metadata lives in src/data/seo.json. Set VITE_SITE_URL + VITE_BASE in .env or CI.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadEnv } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const env = loadEnv('production', root, '');

const siteUrl = (env.VITE_SITE_URL?.trim() || 'https://jenilop17.github.io/kinetiq').replace(/\/+$/, '');
const site = {
  name: 'KINETIQ',
  legalName: 'KINETIQ Studio Ltd',
  email: 'hello@kinetiq.studio',
  description: 'Creative growth studio for ambitious consumer brands. Strategy, creative, performance media and digital experiences.',
  logo: `${siteUrl}/og.jpg`,
  ogImage: `${siteUrl}/og.jpg`,
};

const abs = (p) => `${siteUrl}${p === '/' ? '/' : `${p.replace(/\/+$/, '')}/`}`;

const escapeHtml = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const jsonLd = (value) => JSON.stringify(value).replace(/</g, '\\u003c');

const { routes } = JSON.parse(await readFile(path.join(root, 'src/data/seo.json'), 'utf8'));

const template = await readFile(path.join(dist, 'index.html'), 'utf8');
const marker = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
if (!marker.test(template)) {
  console.error('[seo] Could not find <!--seo:start-->…<!--seo:end--> in dist/index.html');
  process.exit(1);
}

function orgNode() {
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${siteUrl}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: `${siteUrl}/`,
    logo: site.logo,
    image: site.ogImage,
    email: site.email,
    description: site.description,
    areaServed: 'Worldwide',
    priceRange: '$$$',
    sameAs: ['https://www.instagram.com/', 'https://www.linkedin.com/', 'https://www.tiktok.com/', 'https://x.com/'],
  };
}

function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: site.name,
    publisher: { '@id': `${siteUrl}/#organization` },
    inLanguage: 'en',
  };
}

function structuredData(route, url) {
  const graph = [orgNode(), websiteNode()];
  if (route.type === 'article' && route.article) {
    graph.push({
      '@type': route.path.startsWith('/work/') ? 'Article' : 'BlogPosting',
      '@id': `${url}#article`,
      headline: route.title.replace(/ \| KINETIQ$/, ''),
      description: route.description,
      datePublished: route.article.published,
      dateModified: route.article.published,
      articleSection: route.article.section,
      author: route.article.author ? { '@type': 'Person', name: route.article.author } : { '@id': `${siteUrl}/#organization` },
      publisher: { '@id': `${siteUrl}/#organization` },
      image: site.ogImage,
      mainEntityOfPage: url,
      isPartOf: { '@id': `${siteUrl}/#website` },
      inLanguage: 'en',
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

function headTags(route) {
  const is404 = route.path === '/404';
  const url = is404 ? `${siteUrl}/404.html` : abs(route.path);
  const type = route.type === 'article' ? 'article' : 'website';
  const robots = route.noindex || is404 ? 'noindex, follow' : 'index, follow';
  const title = escapeHtml(route.title);
  const description = escapeHtml(route.description);

  const lines = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${robots}" />`,
    is404 ? '' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:site_name" content="${site.name}" />`,
    `<meta property="og:locale" content="en_GB" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${site.ogImage}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${site.name} — We make brands impossible to ignore." />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${site.ogImage}" />`,
  ];

  if (route.type === 'article' && route.article) {
    lines.push(`<meta property="article:published_time" content="${route.article.published}" />`);
    if (route.article.section) lines.push(`<meta property="article:section" content="${escapeHtml(route.article.section)}" />`);
    if (route.article.author) lines.push(`<meta property="article:author" content="${escapeHtml(route.article.author)}" />`);
  }

  lines.push(
    `<script type="application/ld+json" id="route-jsonld">${jsonLd(structuredData(route, is404 ? siteUrl : url))}</script>`,
  );

  return lines.filter(Boolean).map((l) => `    ${l}`).join('\n');
}

async function write(rel, content) {
  const target = path.join(dist, rel);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, content);
}

let written = 0;
const sitemapRoutes = [];

for (const route of routes) {
  const html = template.replace(marker, `<!--seo:start-->\n${headTags(route)}\n    <!--seo:end-->`);
  if (route.path === '/') {
    await write('index.html', html);
  } else if (route.path === '/404') {
    await write('404.html', html);
  } else {
    await write(path.join(route.path.replace(/^\/+/, ''), 'index.html'), html);
  }
  if (!route.noindex && route.path !== '/404') sitemapRoutes.push(route);
  written += 1;
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapRoutes
  .map(
    (route) =>
      `  <url>\n    <loc>${abs(route.path)}</loc>\n    <lastmod>${route.lastmod || new Date().toISOString().slice(0, 10)}</lastmod>\n    <changefreq>${route.changefreq || 'monthly'}</changefreq>\n    <priority>${route.priority || '0.5'}</priority>\n  </url>`,
  )
  .join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

await write('sitemap.xml', sitemap);
await write('robots.txt', robots);

console.log(`[seo] wrote ${written} HTML routes + 404.html + sitemap.xml (${sitemapRoutes.length} urls) + robots.txt for ${siteUrl}`);
