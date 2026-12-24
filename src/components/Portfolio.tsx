import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS, PortfolioCategory } from '../data/portfolio';
import { Language, TRANSLATIONS } from '../data/translations';

interface Props {
  lang: Language;
}

export function Portfolio({ lang }: Props) {
  const t = TRANSLATIONS[lang];
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="portfolio" className="section section--charcoal">
      <div className="container">
        <div className="section-header">
          <span className="section-label">{t.portfolio.label}</span>
          <h2 className="section-heading">{t.portfolio.heading}</h2>
          <p className="section-subheading">{t.portfolio.subheading}</p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Portfolio categories">
          {PORTFOLIO_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.key}
              className={`filter-btn ${activeCategory === cat.key ? 'filter-btn--active' : ''}`}
              onClick={() => {
                setActiveCategory(cat.key);
                setLightboxIndex(null);
              }}
            >
              {lang === 'mr' ? cat.labelMr : cat.labelEn}
            </button>
          ))}
        </div>

        <div className="masonry-grid">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`portfolio-card portfolio-card--${item.aspect}`}
              onClick={() => setLightboxIndex(idx)}
            >
              <img
                src={item.src}
                alt={lang === 'mr' ? item.titleMr : item.titleEn}
                loading="lazy"
              />
              {item.type === 'video' && (
                <span className="portfolio-card__play" aria-hidden="true">
                  <Play size={22} fill="currentColor" />
                </span>
              )}
              <div className="portfolio-card__overlay">
                <span className="portfolio-card__cat">
                  {
                    PORTFOLIO_CATEGORIES.find((c) => c.key === item.category)?.[
                      lang === 'mr' ? 'labelMr' : 'labelEn'
                    ]
                  }
                </span>
                <h3>{lang === 'mr' ? item.titleMr : item.titleEn}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {currentItem && lightboxIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="lightbox__close"
            onClick={() => setLightboxIndex(null)}
            aria-label={t.portfolio.lightboxClose}
          >
            <X size={28} />
          </button>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
            }}
            aria-label={t.portfolio.prev}
          >
            <ChevronLeft size={32} />
          </button>

          <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
            {currentItem.videoUrl ? (
              <video src={currentItem.videoUrl} controls autoPlay className="lightbox__media" />
            ) : (
              <img
                src={currentItem.src}
                alt={lang === 'mr' ? currentItem.titleMr : currentItem.titleEn}
                className="lightbox__media"
              />
            )}
            <div className="lightbox__caption">
              <strong>{lang === 'mr' ? currentItem.titleMr : currentItem.titleEn}</strong>
              <span>
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
            }}
            aria-label={t.portfolio.next}
          >
            <ChevronRight size={32} />
          </button>
        </div>
      )}
    </section>
  );
}
