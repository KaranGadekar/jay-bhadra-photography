import { Check, MessageCircle } from 'lucide-react';
import { PACKAGES } from '../data/packages';
import { Language, TRANSLATIONS } from '../data/translations';
import { buildWhatsAppLink } from '../data/config';

interface Props {
  lang: Language;
}

export function Packages({ lang }: Props) {
  const t = TRANSLATIONS[lang];

  return (
    <section id="packages" className="section section--charcoal">
      <div className="container">
        <div className="section-header">
          <span className="section-label">{t.packages.label}</span>
          <h2 className="section-heading">{t.packages.heading}</h2>
          <p className="section-subheading">{t.packages.subheading}</p>
        </div>

        <div className="packages-grid">
          {PACKAGES.map((pkg) => {
            const name = lang === 'mr' ? pkg.nameMr : pkg.nameEn;
            const desc = lang === 'mr' ? pkg.descMr : pkg.descEn;
            const inclusions = lang === 'mr' ? pkg.inclusionsMr : pkg.inclusionsEn;
            const waHref = buildWhatsAppLink(
              lang === 'mr'
                ? `नमस्कार जय भद्रा फोटोग्राफी, मला "${name}" बद्दल माहिती आणि दर जाणून घ्यायचे आहेत.`
                : `Hello Jay Bhadra Photography, I would like to enquire about the "${name}" and its details.`
            );

            return (
              <article
                key={pkg.id}
                className={`package-card ${pkg.featured ? 'package-card--featured' : ''}`}
              >
                <h3>{name}</h3>
                <p className="package-card__desc">{desc}</p>

                <span className="package-card__label">{t.packages.inclusionsTitle}</span>
                <ul className="package-card__list">
                  {inclusions.map((inc) => (
                    <li key={inc}>
                      <Check size={15} className="gold-icon" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>

                {pkg.priceLabel && <div className="package-card__price">{pkg.priceLabel}</div>}

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn btn-sm package-card__btn ${
                    pkg.featured ? 'btn-gold' : 'btn-outline'
                  }`}
                >
                  <MessageCircle size={15} />
                  <span>{t.packages.ctaBtn}</span>
                </a>
              </article>
            );
          })}
        </div>

        <p className="section-footnote">{t.packages.customNote}</p>
      </div>
    </section>
  );
}
