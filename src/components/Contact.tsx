import { Phone, MessageCircle, User, Instagram, MapPin } from 'lucide-react';
import { Language, TRANSLATIONS } from '../data/translations';
import { STUDIO_CONFIG, buildWhatsAppLink } from '../data/config';
import { EnquiryForm } from './EnquiryForm';

interface Props {
  lang: Language;
}

export function Contact({ lang }: Props) {
  const t = TRANSLATIONS[lang];
  const waHref = buildWhatsAppLink(
    lang === 'mr'
      ? 'नमस्कार जय भद्रा फोटोग्राफी, मला तुमच्या सेवांबद्दल माहिती हवी आहे.'
      : 'Hello Jay Bhadra Photography, I would like to enquire about your services.'
  );

  return (
    <section id="contact" className="section section--charcoal">
      <div className="container">
        <div className="section-header">
          <span className="section-label">{t.contact.label}</span>
          <h2 className="section-heading">{t.contact.heading}</h2>
          <p className="section-subheading">{t.contact.subheading}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-card">
              <h3>{STUDIO_CONFIG.businessName}</h3>

              <div className="contact-row">
                <User size={18} className="gold-icon" />
                <div>
                  <small>{t.contact.ownerLabel}</small>
                  <strong>{lang === 'mr' ? STUDIO_CONFIG.ownerMr : STUDIO_CONFIG.owner}</strong>
                </div>
              </div>

              <div className="contact-row">
                <Phone size={18} className="gold-icon" />
                <div>
                  <small>{t.contact.phoneLabel}</small>
                  <a href={STUDIO_CONFIG.telHref}>{STUDIO_CONFIG.phoneDisplay}</a>
                </div>
              </div>

              <div className="contact-row">
                <MessageCircle size={18} className="gold-icon" />
                <div>
                  <small>{t.contact.whatsappLabel}</small>
                  <a href={waHref} target="_blank" rel="noopener noreferrer">
                    {STUDIO_CONFIG.whatsappDisplay}
                  </a>
                </div>
              </div>

              {STUDIO_CONFIG.instagramUrl && (
                <div className="contact-row">
                  <Instagram size={18} className="gold-icon" />
                  <div>
                    <small>Instagram</small>
                    <a href={STUDIO_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer">
                      Follow on Instagram
                    </a>
                  </div>
                </div>
              )}

              {(STUDIO_CONFIG.locationEn || STUDIO_CONFIG.locationMr) && (
                <div className="contact-row">
                  <MapPin size={18} className="gold-icon" />
                  <div>
                    <small>{lang === 'mr' ? 'पत्ता' : 'Location'}</small>
                    <strong>
                      {lang === 'mr' ? STUDIO_CONFIG.locationMr : STUDIO_CONFIG.locationEn}
                    </strong>
                  </div>
                </div>
              )}

              <div className="contact-btns">
                <a href={STUDIO_CONFIG.telHref} className="btn btn-gold">
                  <Phone size={16} />
                  <span>{t.contact.callNow}</span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={16} />
                  <span>{t.contact.chatWhatsapp}</span>
                </a>
              </div>
            </div>
          </div>

          <EnquiryForm lang={lang} />
        </div>
      </div>
    </section>
  );
}
