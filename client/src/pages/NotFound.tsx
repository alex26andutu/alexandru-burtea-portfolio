/*
 * DESIGN SYSTEM: Warm Editorial Craft
 * NotFound: Editorial 404 page consistent with the rest of the portfolio.
 * Prerendered to dist/404.html, which Netlify serves with status 404 for any
 * URL that has no file. Language follows the URL: /en/... gets English.
 */

import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import { useLanguage } from '@/contexts/LanguageContext';
import { NOT_FOUND_TEXT } from '@/lib/pageText';
import { HOME_PATH } from '@/lib/routes';

export default function NotFound() {
  const { language } = useLanguage();
  const text = NOT_FOUND_TEXT[language];

  // 404.html is one file for every bad URL, prerendered in Dutch; under /en
  // the page switches to English on mount, so the tab title must follow.
  useEffect(() => {
    document.title = text.title;
  }, [text.title]);

  return (
    <>
      <Navbar solid />
      <main className="min-h-screen w-full flex items-center justify-center bg-background px-6">
        <div className="max-w-xl text-center">
          <span className="section-label section-accent inline-flex">{text.label}</span>
          <h1 className="font-display text-7xl md:text-9xl font-light text-foreground leading-none mt-8 tracking-tight">
            404
          </h1>
          <p className="mt-8 text-foreground/75 text-base md:text-lg leading-relaxed max-w-md mx-auto">
            {text.body}
          </p>
          <div className="mt-10 flex items-center justify-center gap-3">
            <a
              href={HOME_PATH[language]}
              className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3 text-sm font-medium tracking-wide hover:bg-foreground/85 transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M13 7H1m5-5L1 7l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {text.back}
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
