/*
 * Server entry — used only at build time by scripts/prerender.mjs.
 *
 * Renders each page to static HTML and describes the <head> it needs, so every
 * URL ships as its own file that crawlers and link-preview bots (LinkedIn,
 * WhatsApp, Slack) can read without running JavaScript.
 *
 * The browser still boots with createRoot (not hydrateRoot) — the prerendered
 * markup is replaced on mount. That keeps us immune to hydration mismatches
 * from localStorage-dependent state such as the theme.
 */

import { renderToString } from 'react-dom/server';
import { Router } from 'wouter';
import App from './App';
import { CATEGORY_TEXT, CATEGORY_UI, HOME_TEXT, NOT_FOUND_TEXT } from './lib/pageText';
import {
  HOME_PATH,
  absoluteUrl,
  allPages,
  categoryPath,
  counterpartPath,
  type Language,
} from './lib/routes';

export function render(url = '/'): string {
  return renderToString(
    <Router ssrPath={url}>
      <App />
    </Router>
  );
}

export interface PrerenderPage {
  /** URL path the page is rendered at. */
  path: string;
  /** Output file, relative to dist/. */
  file: string;
  lang: Language;
  title: string;
  description: string;
  /** Absent on the 404 page, which must not be indexed. */
  canonical?: string;
  alternates?: { nl: string; en: string; 'x-default': string };
  /** JSON-LD objects to add to <head>, besides the site-level ones. */
  jsonLd: object[];
  /** Only the homepages show the hero photo, so only they preload it. */
  preloadHero: boolean;
}

/* '/' → index.html, '/en' → en.html, '/en/kitchens' → en/kitchens.html */
function fileFor(path: string): string {
  return path === '/' ? 'index.html' : `${path.slice(1)}.html`;
}

export function prerenderPages(): PrerenderPage[] {
  const pages: PrerenderPage[] = allPages().map((page) => {
    const alternates = {
      nl: absoluteUrl(counterpartPath(page.path, 'nl')),
      en: absoluteUrl(counterpartPath(page.path, 'en')),
      'x-default': absoluteUrl(counterpartPath(page.path, 'nl')),
    };
    const base = {
      path: page.path,
      file: fileFor(page.path),
      lang: page.lang,
      canonical: absoluteUrl(page.path),
      alternates,
    };
    if (page.kind === 'home') {
      return { ...base, ...HOME_TEXT[page.lang], jsonLd: [], preloadHero: true };
    }
    const text = CATEGORY_TEXT[page.category]![page.lang];
    return {
      ...base,
      title: text.title,
      description: text.description,
      preloadHero: false,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: CATEGORY_UI[page.lang].home,
              item: absoluteUrl(HOME_PATH[page.lang]),
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: text.h1,
              item: absoluteUrl(categoryPath(page.category, page.lang)),
            },
          ],
        },
      ],
    };
  });

  pages.push({
    path: '/404',
    file: '404.html',
    lang: 'nl',
    title: NOT_FOUND_TEXT.nl.title,
    description: NOT_FOUND_TEXT.nl.body,
    jsonLd: [],
    preloadHero: false,
  });

  return pages;
}
