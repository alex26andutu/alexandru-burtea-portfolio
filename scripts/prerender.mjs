/*
 * Post-build prerender: renders every page of the site to its own static HTML
 * file, with the <head> that page needs, and writes sitemap.xml.
 *
 *   /                → dist/index.html      /en           → dist/en.html
 *   /keukens         → dist/keukens.html    /en/kitchens  → dist/en/kitchens.html
 *   (any other URL)  → dist/404.html, served by Netlify with status 404
 *
 * Runs after `vite build` (client) and `vite build --ssr` (server bundle).
 *
 * Not fail-safe any more, on purpose: the category pages and /en exist only
 * as files this script writes. If it fails, the build fails, and Netlify keeps
 * serving the previous deploy instead of publishing a site with missing pages.
 */

import { readFileSync, writeFileSync, existsSync, rmSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const templatePath = resolve(dist, 'index.html');
const serverEntry = resolve(root, 'dist-server/entry-server.js');

const ROOT_DIV = '<div id="root"></div>';
const SITE_URL = 'https://alexandruburtea.nl';

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* Replace exactly one match, or stop the build: a silent miss would ship the
 * homepage's title or canonical on another page. */
function swap(html, pattern, replacement, what) {
  const matches = html.match(new RegExp(pattern.source, pattern.flags.replace('g', '') + 'g'));
  if (!matches || matches.length !== 1) {
    throw new Error(`template: expected one ${what}, found ${matches ? matches.length : 0}`);
  }
  return html.replace(pattern, replacement);
}

function buildHead(template, page) {
  let html = template;
  const title = esc(page.title);
  const desc = esc(page.description);

  html = swap(html, /<html lang="[^"]*">/, `<html lang="${page.lang}">`, '<html lang>');
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`, '<title>');
  html = swap(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${desc}" />`, 'meta description');
  html = swap(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`, 'og:title');
  html = swap(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${desc}" />`, 'og:description');
  html = swap(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${title}" />`, 'twitter:title');
  html = swap(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${desc}" />`, 'twitter:description');

  const [locale, altLocale] = page.lang === 'en' ? ['en_US', 'nl_NL'] : ['nl_NL', 'en_US'];
  html = swap(html, /<meta property="og:locale" content="[^"]*" \/>/, `<meta property="og:locale" content="${locale}" />`, 'og:locale');
  html = swap(html, /<meta property="og:locale:alternate" content="[^"]*" \/>/, `<meta property="og:locale:alternate" content="${altLocale}" />`, 'og:locale:alternate');

  const hreflang = /(\s*<link rel="alternate" hreflang="[^"]*"\s+href="[^"]*" \/>){3}/;
  if (page.canonical) {
    html = swap(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${page.canonical}" />`, 'canonical');
    html = swap(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${page.canonical}" />`, 'og:url');
    const a = page.alternates;
    html = swap(
      html,
      hreflang,
      `\n    <link rel="alternate" hreflang="nl" href="${a.nl}" />` +
        `\n    <link rel="alternate" hreflang="en" href="${a.en}" />` +
        `\n    <link rel="alternate" hreflang="x-default" href="${a['x-default']}" />`,
      'hreflang block'
    );
  } else {
    // 404: nothing to canonicalise, and it must stay out of the index.
    html = swap(html, /\s*<link rel="canonical" href="[^"]*" \/>/, '', 'canonical');
    html = swap(html, /\s*<meta property="og:url" content="[^"]*" \/>/, '', 'og:url');
    html = swap(html, hreflang, '', 'hreflang block');
    html = swap(html, /<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex" />', 'meta robots');
  }

  if (!page.preloadHero) {
    html = html.replace(/\s*<link rel="preload" as="image"[^>]*hero_main[^>]*\/>/g, '');
  }

  if (page.jsonLd.length) {
    const scripts = page.jsonLd
      .map((obj) => `    <script type="application/ld+json">\n${JSON.stringify(obj, null, 2)}\n    </script>\n`)
      .join('');
    html = html.replace('</head>', `${scripts}  </head>`);
  }
  return html;
}

function sitemap(pages) {
  const urls = pages
    .filter((p) => p.canonical)
    .map(
      (p) => `  <url>
    <loc>${p.canonical}</loc>
    <xhtml:link rel="alternate" hreflang="nl" href="${p.alternates.nl}" />
    <xhtml:link rel="alternate" hreflang="en" href="${p.alternates.en}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${p.alternates['x-default']}" />
  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

async function main() {
  if (!existsSync(templatePath)) throw new Error('dist/index.html not found');
  if (!existsSync(serverEntry)) throw new Error('server bundle not found');

  const template = readFileSync(templatePath, 'utf8');
  if (!template.includes(ROOT_DIV)) throw new Error('root div not found in index.html');

  const { render, prerenderPages } = await import(pathToFileURL(serverEntry).href);
  const pages = prerenderPages();

  for (const page of pages) {
    const appHtml = render(page.path);
    if (!appHtml || appHtml.length < 500) {
      throw new Error(`rendered output for ${page.path} is suspiciously small`);
    }
    const html = buildHead(template, page).replace(ROOT_DIV, `<div id="root">${appHtml}</div>`);
    const out = resolve(dist, page.file);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, html, 'utf8');
    console.log(`[prerender] ${page.path.padEnd(30)} → ${page.file} (${appHtml.length} bytes)`);
  }

  writeFileSync(resolve(dist, 'sitemap.xml'), sitemap(pages), 'utf8');
  console.log(`[prerender] sitemap.xml: ${pages.filter((p) => p.canonical).length} URLs (${SITE_URL})`);
}

main()
  .catch((err) => {
    console.error('[prerender] FAILED:', err?.stack ?? err);
    process.exitCode = 1;
  })
  .finally(() => {
    // The server bundle is a build artifact — never publish it.
    rmSync(resolve(root, 'dist-server'), { recursive: true, force: true });
  });
