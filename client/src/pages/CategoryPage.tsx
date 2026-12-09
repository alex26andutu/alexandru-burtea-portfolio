/*
 * One portfolio category on its own URL (/keukens, /en/kitchens, ...).
 * Prerendered to static HTML at build time, so the H1, intro and image tags
 * are in the file a crawler downloads. The <head> for this page (title,
 * description, canonical, hreflang, Open Graph, BreadcrumbList) is written by
 * scripts/prerender.mjs from the same text in lib/pageText.ts.
 */

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CategoryGallery from '@/components/CategoryGallery';
import { useLanguage } from '@/contexts/LanguageContext';
import { photos, populatedCategories, type PhotoCategory } from '@/lib/photos';
import { CATEGORY_TEXT, CATEGORY_UI } from '@/lib/pageText';
import { HOME_PATH, categoryPath } from '@/lib/routes';

export default function CategoryPage({ category }: { category: PhotoCategory }) {
  const { language, t } = useLanguage();
  const text = CATEGORY_TEXT[category]![language];
  const ui = CATEGORY_UI[language];
  const list = photos.filter((p) => p.category === category);
  const others = populatedCategories.filter((c) => c !== category);

  return (
    <div className="min-h-screen">
      <Navbar solid />
      <main className="pt-32 md:pt-40 pb-24 md:pb-32 bg-secondary">
        <div className="container">
          <nav aria-label={ui.breadcrumb} className="text-xs tracking-[0.15em] uppercase text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <a href={HOME_PATH[language]} className="hover:text-primary transition-colors">
                  {ui.home}
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground">
                {text.h1}
              </li>
            </ol>
          </nav>

          <h1 className="font-display text-5xl md:text-7xl font-light text-foreground leading-[1.02] tracking-tight mt-6">
            {text.h1}
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground text-base md:text-lg leading-relaxed">
            {text.intro}
          </p>
          <p className="mt-4 text-xs tracking-[0.2em] uppercase text-muted-foreground">
            {list.length} {t.portfolio.photos}
          </p>

          <div className="mt-12">
            <CategoryGallery photos={list} />
          </div>

          <nav aria-label={ui.other} className="mt-20 pt-10 border-t border-border">
            <span className="section-label section-accent">{ui.other}</span>
            <ul className="mt-6 flex flex-wrap gap-3">
              {others.map((c) => (
                <li key={c}>
                  <a
                    href={categoryPath(c, language)}
                    className="inline-block rounded-full border border-border px-4 py-2 text-sm text-foreground/85 hover:border-primary hover:text-primary transition-colors"
                  >
                    {t.portfolio.categories[c]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>
      <Footer />
    </div>
  );
}
