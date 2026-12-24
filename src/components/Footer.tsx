import { Camera, Phone, MessageCircle, ArrowUpRight, Instagram } from 'lucide-react';
import { Language, TRANSLATIONS } from '../data/translations';
import { STUDIO_CONFIG, GMC_CONFIG, buildWhatsAppLink } from '../data/config';

interface Props {
  lang: Language;
}

export function Footer({ lang }: Props) {
  const t = TRANSLATIONS[lang];
  const waHref = buildWhatsAppLink(
    lang === 'mr'
      ? 'नमस्कार जय भद्रा फोटोग्राफी, मला चौकशी करायची आहे.'
      : 'Hello Jay Bhadra Photography, I would like to enquire.'
  );

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="brand-logo">
            <span className="brand-logo__mark" aria-hidden="true">
              <Camera size={20} />
            </span>
            <span className="brand-logo__text">
              <strong>{STUDIO_CONFIG.businessName}</strong>
              <small>{lang === 'mr' ? STUDIO_CONFIG.ownerMr : STUDIO_CONFIG.owner}</small>
            </span>
          </div>
          <p className="footer-desc">{t.footer.desc}</p>
        </div>

        <div>
          <h4>{t.footer.quickLinks}</h4>
          <ul className="footer-links">
            <li><a href="#home">{t.nav.home}</a></li>
            <li><a href="#about">{t.nav.about}</a></li>
            <li><a href="#services">{t.nav.services}</a></li>
            <li><a href="#portfolio">{t.nav.portfolio}</a></li>
            <li><a href="#packages">{t.nav.packages}</a></li>
            <li><a href="#contact">{t.nav.contact}</a></li>
          </ul>
        </div>

        <div>
          <h4>{t.footer.contactHeading}</h4>
          <ul className="footer-links">
            <li>
              <a href={STUDIO_CONFIG.telHref} className="footer-contact-link">
                <Phone size={15} /> {STUDIO_CONFIG.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-link"
              >
                <MessageCircle size={15} /> {STUDIO_CONFIG.whatsappDisplay}
              </a>
            </li>
            {STUDIO_CONFIG.instagramUrl && (
              <li>
                <a
                  href={STUDIO_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-contact-link"
                >
                  <Instagram size={15} /> Instagram
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom__inner">
          <p>
            © {new Date().getFullYear()} {STUDIO_CONFIG.businessName}. {t.footer.rights}
          </p>
          <a
            href={GMC_CONFIG.url}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-gmc-credit"
          >
            {t.footer.gmcCreditPrefix} <strong>{GMC_CONFIG.name}</strong>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
