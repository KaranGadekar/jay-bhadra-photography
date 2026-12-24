import { ArrowRight, MessageCircle, Camera } from 'lucide-react';
import { Language, TRANSLATIONS } from '../data/translations';
import { buildWhatsAppLink } from '../data/config';

interface Props {
  lang: Language;
}

export function Hero({ lang }: Props) {
  const t = TRANSLATIONS[lang];
  const waHref = buildWhatsAppLink(
    lang === 'mr'
      ? 'नमस्कार जय भद्रा फोटोग्राफी, मला माझ्या कार्यक्रमाच्या बुकिंगबद्दल चौकशी करायची आहे.'
      : 'Hello Jay Bhadra Photography, I would like to enquire about booking your services.'
  );

  return (
    <section id="home" className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__overlay" aria-hidden="true" />

      <div className="container hero__content">
        <span className="hero__eyebrow">
          <Camera size={15} />
          {t.hero.eyebrow}
        </span>

        <h1 className="hero__title">{t.hero.title}</h1>
        <p className="hero__tagline">{t.hero.tagline}</p>
        <p className="hero__desc">{t.hero.description}</p>

        <div className="hero__actions">
          <a href="#portfolio" className="btn btn-gold">
            <span>{t.hero.ctaPortfolio}</span>
            <ArrowRight size={17} />
          </a>
          <a href="#services" className="btn btn-outline">
            <span>{t.hero.ctaServices}</span>
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <MessageCircle size={17} />
            <span>{t.hero.ctaWhatsapp}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
