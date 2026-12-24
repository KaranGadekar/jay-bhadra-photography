import { CheckCircle2 } from 'lucide-react';
import { Language, TRANSLATIONS } from '../data/translations';

interface Props {
  lang: Language;
}

export function About({ lang }: Props) {
  const t = TRANSLATIONS[lang];

  return (
    <section id="about" className="section section--charcoal">
      <div className="container about-grid">
        <div className="about-media">
          <div className="about-image-frame">
            <img
              src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=900&q=80"
              alt="Photographer capturing creative moments with professional camera"
              loading="lazy"
            />
          </div>
          <div className="about-badge">
            <strong>{t.about.ownerTitle}</strong>
          </div>
        </div>

        <div className="about-content">
          <span className="section-label">{t.about.label}</span>
          <h2 className="section-heading">{t.about.heading}</h2>
          <p className="about-owner">{t.about.ownerTitle}</p>
          <p className="about-text">{t.about.description1}</p>
          <p className="about-text">{t.about.description2}</p>

          <ul className="about-list">
            {t.about.focusPoints.map((point) => (
              <li key={point}>
                <CheckCircle2 size={18} className="gold-icon" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
