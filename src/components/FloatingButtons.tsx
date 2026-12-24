import { useEffect, useState } from 'react';
import { MessageCircle, Phone, ArrowUp } from 'lucide-react';
import { STUDIO_CONFIG, buildWhatsAppLink } from '../data/config';
import { Language, TRANSLATIONS } from '../data/translations';

interface Props {
  lang: Language;
}

export function FloatingButtons({ lang }: Props) {
  const [showTop, setShowTop] = useState(false);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waHref = buildWhatsAppLink(
    lang === 'mr'
      ? 'नमस्कार जय भद्रा फोटोग्राफी, मला फोटोग्राफी/व्हिडिओग्राफी सेवेबद्दल चौकशी करायची आहे.'
      : 'Hello Jay Bhadra Photography, I would like to enquire about your services.'
  );

  return (
    <div className="floating-actions">
      {showTop && (
        <button
          type="button"
          className="fab fab--top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={t.floating.top}
          title={t.floating.top}
        >
          <ArrowUp size={20} />
        </button>
      )}
      <a
        href={STUDIO_CONFIG.telHref}
        className="fab fab--call"
        aria-label={t.floating.call}
        title={t.floating.call}
      >
        <Phone size={20} />
      </a>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="fab fab--wa"
        aria-label={t.floating.whatsapp}
        title={t.floating.whatsapp}
      >
        <MessageCircle size={22} />
      </a>
    </div>
  );
}
