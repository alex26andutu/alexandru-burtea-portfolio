/*
 * Every page the site serves, in both languages. One list drives the client
 * router, the language toggle (each page knows its counterpart), the build-time
 * prerender (one static HTML file per entry) and sitemap.xml.
 *
 * Dutch is the main language and has no prefix; English lives under /en.
 * Paths carry no trailing slash, and neither do canonical URLs.
 */

import type { PhotoCategory } from './photos';

export type Language = 'en' | 'nl';

export const SITE_URL = 'https://alexandruburtea.nl';

export const HOME_PATH: Record<Language, string> = { nl: '/', en: '/en' };

export const CATEGORY_SLUGS: Partial<Record<PhotoCategory, Record<Language, string>>> = {
  kitchen: { nl: '/keukens', en: '/en/kitchens' },
  living_room: { nl: '/woonkamers', en: '/en/living-rooms' },
  bedroom_wardrobe: { nl: '/slaapkamers-en-kasten', en: '/en/bedrooms-and-wardrobes' },
  hallway: { nl: '/gangen', en: '/en/hallways' },
  bathroom: { nl: '/badkamers', en: '/en/bathrooms' },
  office_reception: { nl: '/kantoren-en-recepties', en: '/en/offices-and-receptions' },
};

export type Page =
  | { kind: 'home'; lang: Language; path: string }
  | { kind: 'category'; lang: Language; path: string; category: PhotoCategory };

export function categoryPath(category: PhotoCategory, lang: Language): string {
  return CATEGORY_SLUGS[category]![lang];
}

export function allPages(): Page[] {
  const pages: Page[] = [];
  for (const lang of ['nl', 'en'] as Language[]) {
    pages.push({ kind: 'home', lang, path: HOME_PATH[lang] });
    for (const [category, slugs] of Object.entries(CATEGORY_SLUGS)) {
      pages.push({ kind: 'category', lang, path: slugs![lang], category: category as PhotoCategory });
    }
  }
  return pages;
}

/* Tolerates a trailing slash, so /en/ and /keukens/ still resolve. */
function normalize(path: string): string {
  const p = path.split(/[?#]/)[0];
  return p.length > 1 ? p.replace(/\/+$/, '') : p;
}

export function findPage(path: string): Page | undefined {
  const p = normalize(path);
  return allPages().find((page) => page.path === p);
}

/* Language of any path, including ones that 404: /en/... is English. */
export function languageOf(path: string): Language {
  const p = normalize(path);
  return p === '/en' || p.startsWith('/en/') ? 'en' : 'nl';
}

/* The same page in the other language; unknown paths fall back to that home. */
export function counterpartPath(path: string, to: Language): string {
  const page = findPage(path);
  if (!page) return HOME_PATH[to];
  return page.kind === 'home' ? HOME_PATH[to] : categoryPath(page.category, to);
}

export function absoluteUrl(path: string): string {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}
