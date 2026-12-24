import { Camera, Film, Sparkles, CalendarCheck, Sliders, BookOpen } from 'lucide-react';
import { Language, TRANSLATIONS } from '../data/translations';

const ICONS = [Camera, Film, Sparkles, CalendarCheck, Sliders, BookOpen];

interface Props {
  lang: Language;
}

export function WhyChooseUs({ lang }: Props) {
  const t = TRANSLATIONS[lang];

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">{t.whyChoose.label}</span>
          <h2 className="section-heading">{t.whyChoose.heading}</h2>
        </div>

        <div className="features-grid">
          {t.whyChoose.items.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div key={item.title} className="feature-card">
                <span className="feature-card__icon">
                  <Icon size={22} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
