import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadEnv } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputDirectory = path.join(root, 'dist');
const env = loadEnv('production', root, '');
const configuredOrigin =
  process.env.VITE_SITE_URL ||
  env.VITE_SITE_URL ||
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.VERCEL_URL ||
  'http://localhost:3000';
const siteOrigin = new URL(
  /^https?:\/\//i.test(configuredOrigin)
    ? configuredOrigin
    : `https://${configuredOrigin}`,
).origin;
const routeManifest = JSON.parse(
  await readFile(path.join(root, 'src/data/siteRoutes.json'), 'utf8'),
);
const template = await readFile(path.join(outputDirectory, 'index.html'), 'utf8');

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function replaceMeta(html, key, attribute, content) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(
    `<meta\\s+${attribute}="${escapedKey}"\\s+content="[^"]*"\\s*\\/?>`,
    'i',
  );
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

function htmlForPage(page, locale, alternatePage) {
  let html = template.replace(/<html lang="[^"]*">/, `<html lang="${locale}">`);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(page.title)}</title>`);
  html = replaceMeta(html, 'description', 'name', page.description);
  html = replaceMeta(html, 'og:title', 'property', page.title);
  html = replaceMeta(html, 'og:description', 'property', page.description);
  html = replaceMeta(
    html,
    'og:type',
    'property',
    page.path.includes('/articles/') || page.path.includes('/atik/')
      ? 'article'
      : 'website',
  );
  html = replaceMeta(html, 'twitter:title', 'name', page.title);
  html = replaceMeta(html, 'twitter:description', 'name', page.description);

  const canonical = new URL(page.path, siteOrigin).href;
  const links = [`<link rel="canonical" href="${canonical}" />`];
  if (alternatePage) {
    links.push(
      `<link rel="alternate" hreflang="${locale}" href="${canonical}" />`,
      `<link rel="alternate" hreflang="${locale === 'en' ? 'ht' : 'en'}" href="${new URL(alternatePage.path, siteOrigin).href}" />`,
      `<link rel="alternate" hreflang="x-default" href="${new URL(locale === 'en' ? page.path : alternatePage.path, siteOrigin).href}" />`,
    );
  } else if (page.path === '/') {
    links.push(`<link rel="alternate" hreflang="x-default" href="${canonical}" />`);
  }
  html = html.replace('</head>', `    ${links.join('\n    ')}\n  </head>`);
  return html;
}

const pages = [
  { route: routeManifest.root, locale: 'en', key: 'root' },
];

for (const locale of ['en', 'ht']) {
  const localeRoutes = routeManifest.locales[locale];
  for (const key of ['home', 'explore', 'about', 'editorialApproach']) {
    pages.push({ route: localeRoutes[key], locale, key });
  }
  for (const [key, route] of Object.entries(localeRoutes.categories)) {
    pages.push({ route, locale, key: `category:${key}` });
  }
}

const pagesByKey = new Map(
  pages.filter((page) => page.key !== 'root').map((page) => [`${page.locale}:${page.key}`, page]),
);

for (const page of pages) {
  const counterpart =
    page.key === 'root'
      ? undefined
      : pagesByKey.get(`${page.locale === 'en' ? 'ht' : 'en'}:${page.key}`);
  const relativePath = page.route.path.replace(/^\/+|\/+$/g, '');
  const destination = relativePath
    ? path.join(outputDirectory, relativePath, 'index.html')
    : path.join(outputDirectory, 'index.html');
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(
    destination,
    htmlForPage(page.route, page.locale, counterpart?.route),
    'utf8',
  );
}

const sitemapUrls = pages
  .map(
    ({ route }) =>
      `  <url><loc>${new URL(route.path, siteOrigin).href}</loc></url>`,
  )
  .join('\n');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`;
await writeFile(path.join(outputDirectory, 'sitemap.xml'), sitemap, 'utf8');
await writeFile(
  path.join(outputDirectory, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`,
  'utf8',
);

console.log(`Generated ${pages.length} localized pages and sitemap for ${siteOrigin}`);
