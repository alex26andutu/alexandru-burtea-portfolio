/*
 * DESIGN SYSTEM: Warm Editorial Craft
 * Portfolio: six category cards, each a link to that category's own page.
 *
 * A card per room: lead photo, the room name, a line of description, the photo
 * count and an arrow. Six cards read as a body of work; a wall of thumbnails
 * reads as a contact sheet. The photos themselves live on the category pages
 * (/keukens, /en/kitchens, ...), so the homepage loads six images, not sixty.
 */

import { useMemo, useCallback } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { photos, populatedCategories } from '@/lib/photos';
import { categoryPath } from '@/lib/routes';

export default function PortfolioSection() {
  const { t, language } = useLanguage();

  /*
   * Card image. A wide photo fills the card almost exactly; a portrait one
   * would lose about a third of its height, so prefer wide and fall back only
   * if a category has none.
   */
  const cards = useMemo(
    () =>
      populatedCategories.map((cat) => {
        const list = photos.filter((p) => p.category === cat);
        return {
          category: cat,
          lead: list.find((p) => p.orientation === 'wide') ?? list[0],
          count: list.length,
        };
      }),
    []
  );

  /*
   * Cards lean toward the cursor. Only on devices that really hover, and not
   * for visitors who asked for reduced motion; everyone else gets flat cards.
   */
  const tilt = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${(-y * 7).toFixed(2)}deg`);
    el.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(1)}%`);
  }, []);

  const untilt = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  }, []);

  return (
    <section id="portfolio" className="py-24 md:py-36 bg-secondary">
      <div className="container">
        <div className="mb-12">
          <span className="section-label section-accent">{t.portfolio.heading}</span>
          <p className="mt-4 text-muted-foreground text-base max-w-xl leading-relaxed">
            {t.portfolio.subheading}
          </p>
        </div>

        <div className="portfolio-cards">
          {cards.map(({ category, lead, count }, idx) => (
            <a
              key={category}
              href={categoryPath(category, language)}
              className="portfolio-card"
              onMouseMove={tilt}
              onMouseLeave={untilt}
              aria-label={`${t.portfolio.categories[category]} — ${count} ${t.portfolio.photos}`}
            >
              <span className="portfolio-card-media">
                <picture>
                  <source srcSet={`${lead.base}.avif`} type="image/avif" />
                  <source srcSet={`${lead.base}.webp`} type="image/webp" />
                  <img
                    src={lead.src}
                    alt={lead.alt}
                    loading="lazy"
                    decoding="async"
                    className="portfolio-card-img"
                  />
                </picture>
              </span>
              <span className="portfolio-card-idx" aria-hidden="true">
                {String(idx + 1).padStart(2, '0')} — {count} {t.portfolio.photos}
              </span>
              <span className="portfolio-card-body">
                <span className="portfolio-card-text">
                  <span className="portfolio-card-title font-display">
                    {t.portfolio.categories[category]}
                  </span>
                  <span className="portfolio-card-blurb">
                    {t.portfolio.category_blurb[category]}
                  </span>
                </span>
                <span className="portfolio-card-go" aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
