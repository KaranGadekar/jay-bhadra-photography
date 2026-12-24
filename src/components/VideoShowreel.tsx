import { useState } from 'react';
import { Play, X, MessageCircle } from 'lucide-react';
import { SHOWREEL_ITEMS, ShowreelItem } from '../data/portfolio';
import { Language, TRANSLATIONS } from '../data/translations';
import { buildWhatsAppLink } from '../data/config';

interface Props {
  lang: Language;
}

export function VideoShowreel({ lang }: Props) {
  const t = TRANSLATIONS[lang];
  const [selected, setSelected] = useState<ShowreelItem | null>(null);

  return (
    <section id="showreel" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">{t.showreel.label}</span>
          <h2 className="section-heading">{t.showreel.heading}</h2>
          <p className="section-subheading">{t.showreel.subheading}</p>
        </div>

        <div className="showreel-grid">
          {SHOWREEL_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="showreel-card"
              onClick={() => setSelected(item)}
            >
              <img
                src={item.thumbnail}
                alt={lang === 'mr' ? item.titleMr : item.titleEn}
                loading="lazy"
              />
              <div className="showreel-card__overlay">
                <span className="showreel-card__play">
                  <Play size={26} fill="currentColor" />
                </span>
                <span className="showreel-card__cat">
                  {lang === 'mr' ? item.categoryMr : item.categoryEn}
                </span>
                <h3>{lang === 'mr' ? item.titleMr : item.titleEn}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setSelected(null)}>
          <button
            type="button"
            className="lightbox__close"
            onClick={() => setSelected(null)}
            aria-label="Close"
          >
            <X size={28} />
          </button>
          <div className="lightbox__content showreel-modal" onClick={(e) => e.stopPropagation()}>
            {selected.videoUrl ? (
              <video src={selected.videoUrl} controls autoPlay className="lightbox__media" />
            ) : (
              <img
                src={selected.thumbnail}
                alt={lang === 'mr' ? selected.titleMr : selected.titleEn}
                className="lightbox__media"
              />
            )}
            <div className="lightbox__caption">
              <div>
                <strong>{lang === 'mr' ? selected.titleMr : selected.titleEn}</strong>
                <p className="showreel-modal__cat">
                  {lang === 'mr' ? selected.categoryMr : selected.categoryEn}
                </p>
              </div>
              <a
                href={buildWhatsAppLink(
                  lang === 'mr'
                    ? `नमस्कार जय भद्रा फोटोग्राफी, मला "${selected.titleMr}" सारख्या व्हिडिओ/रील शूटबद्दल चौकशी करायची आहे.`
                    : `Hello Jay Bhadra Photography, I would like to enquire about "${selected.titleEn}".`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold btn-sm"
              >
                <MessageCircle size={15} />
                <span>{t.services.enquireBtn}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
