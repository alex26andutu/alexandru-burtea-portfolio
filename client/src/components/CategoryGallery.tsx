/*
 * One category's photos in the two-ratio grid: 'wide' spans two columns at
 * 3/2, 'tall' spans one at 3/4, so nothing is cropped to fit a uniform tile.
 *
 * The lightbox always receives the photos on screen and an index into that
 * same array, so the photo that opens is the photo that was clicked.
 * Photo order is whatever photos.ts defines — fixed, never shuffled.
 */

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import type { Photo } from '@/lib/photos';
import Lightbox from './Lightbox';

/*
 * Photos shown before "Show more". Living Rooms holds 19, which is more
 * scrolling than an employer will spend; the rest come in on request.
 * The prerendered HTML carries this first batch, so crawlers see it too.
 */
const INITIAL_BATCH = 12;

export default function CategoryGallery({ photos }: { photos: Photo[] }) {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  /*
   * A prefix of photos, so a cell's index is valid in both — but the lightbox
   * is handed this list, not the full one, so prev/next can never walk into
   * photos that are still hidden.
   */
  const visiblePhotos = showAll ? photos : photos.slice(0, INITIAL_BATCH);
  const hiddenCount = photos.length - visiblePhotos.length;

  return (
    <>
      <div className="portfolio-grid">
        {visiblePhotos.map((photo, i) => (
          <button
            key={photo.id}
            type="button"
            className={`portfolio-grid-cell ${photo.orientation === 'wide' ? 'is-wide' : 'is-tall'}`}
            onClick={() => setLightboxIndex(i)}
            aria-label={photo.alt}
          >
            <picture>
              <source srcSet={`${photo.base}.avif`} type="image/avif" />
              <source srcSet={`${photo.base}.webp`} type="image/webp" />
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="portfolio-grid-img"
              />
            </picture>
            <span className="portfolio-grid-seq">{String(i + 1).padStart(2, '0')}</span>
          </button>
        ))}
      </div>

      {hiddenCount > 0 && (
        <div className="portfolio-open-foot">
          <button type="button" className="portfolio-show-more" onClick={() => setShowAll(true)}>
            {t.portfolio.show_more}
            <span className="portfolio-show-more-count">+{hiddenCount}</span>
          </button>
        </div>
      )}

      {lightboxIndex !== null && (
        <Lightbox
          photos={visiblePhotos}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((i) => (i !== null && i > 0 ? i - 1 : i))}
          onNext={() =>
            setLightboxIndex((i) => (i !== null && i < visiblePhotos.length - 1 ? i + 1 : i))
          }
        />
      )}
    </>
  );
}
