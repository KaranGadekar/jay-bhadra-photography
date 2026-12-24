import {
  Heart,
  Sparkles,
  Cake,
  Users,
  CalendarDays,
  Camera,
  Film,
  Scissors,
  BookOpen,
  Palette,
  Laptop,
  MessageCircle,
  Check,
} from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/services';
import { Language, TRANSLATIONS } from '../data/translations';
import { buildWhatsAppLink } from '../data/config';

const ICON_MAP: Record<string, typeof Camera> = {
  Heart,
  Sparkles,
  Cake,
  Users,
  CalendarDays,
  Camera,
  Film,
  Scissors,
  BookOpen,
  Palette,
  Laptop,
};

interface Props {
  lang: Language;
}

export function Services({ lang }: Props) {
  const t = TRANSLATIONS[lang];
  const activeServices = SERVICE_CATEGORIES.filter((cat) => cat.enabled);

  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">{t.services.label}</span>
          <h2 className="section-heading">{t.services.heading}</h2>
          <p className="section-subheading">{t.services.subheading}</p>
        </div>

        <div className="services-grid">
          {activeServices.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Camera;
            const title = lang === 'mr' ? cat.titleMr : cat.titleEn;
            const desc = lang === 'mr' ? cat.descMr : cat.descEn;
            const items = lang === 'mr' ? cat.itemsMr : cat.itemsEn;
            const waHref = buildWhatsAppLink(
              lang === 'mr'
                ? `नमस्कार जय भद्रा फोटोग्राफी, मला "${title}" सेवेबद्दल माहिती हवी आहे.`
                : `Hello Jay Bhadra Photography, I would like to enquire about "${title}".`
            );

            return (
              <article key={cat.id} className="service-card">
                <div className="service-card__media">
                  <img src={cat.image} alt={title} loading="lazy" />
                  <span className="service-card__code">{cat.code}</span>
                </div>

                <div className="service-card__body">
                  <div className="service-card__title-row">
                    <span className="service-card__icon">
                      <Icon size={18} />
                    </span>
                    <h3>{title}</h3>
                  </div>

                  <p className="service-card__desc">{desc}</p>

                  <ul className="service-card__items">
                    {items.map((item) => (
                      <li key={item}>
                        <Check size={14} className="gold-icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm service-card__btn"
                  >
                    <MessageCircle size={15} />
                    <span>{t.services.enquireBtn}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <p className="section-footnote">{t.services.note}</p>
      </div>
    </section>
  );
}
