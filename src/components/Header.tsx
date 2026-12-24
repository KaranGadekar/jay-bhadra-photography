import { useState } from 'react';
import { Camera, Menu, X, MessageCircle } from 'lucide-react';
import { Language, TRANSLATIONS } from '../data/translations';
import { STUDIO_CONFIG, buildWhatsAppLink } from '../data/config';

interface Props {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  activeSection: string;
  gmcCompact: boolean;
}

export function Header({ lang, onToggleLang, activeSection, gmcCompact }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'portfolio', label: t.nav.portfolio },
    { id: 'showreel', label: t.nav.gallery },
    { id: 'packages', label: t.nav.packages },
    { id: 'contact', label: t.nav.contact },
  ];

  const waHref = buildWhatsAppLink(
    lang === 'mr'
      ? 'नमस्कार जय भद्रा फोटोग्राफी, मला फोटोग्राफी/व्हिडिओग्राफी सेवेबद्दल माहिती हवी आहे.'
      : 'Hello Jay Bhadra Photography, I would like to enquire about your photography/videography services.'
  );

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className={`site-header ${gmcCompact ? 'site-header--compact' : ''}`}>
      <div className="container site-header__inner">
        <a href="#home" className="brand-logo" onClick={handleNavClick}>
          <span className="brand-logo__mark" aria-hidden="true">
            <Camera size={19} />
          </span>
          <span className="brand-logo__text">
            <strong>{STUDIO_CONFIG.businessName}</strong>
            <small>{lang === 'mr' ? STUDIO_CONFIG.ownerMr : STUDIO_CONFIG.owner}</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? 'nav-link--active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="lang-switch" role="group" aria-label="Language Selector">
            <button
              type="button"
              className={`lang-btn ${lang === 'mr' ? 'lang-btn--active' : ''}`}
              aria-pressed={lang === 'mr'}
              onClick={() => onToggleLang('mr')}
            >
              मराठी
            </button>
            <span className="lang-sep" aria-hidden="true">|</span>
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'lang-btn--active' : ''}`}
              aria-pressed={lang === 'en'}
              onClick={() => onToggleLang('en')}
            >
              English
            </button>
          </div>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold btn-sm header-wa-btn"
          >
            <MessageCircle size={15} />
            <span>{t.nav.whatsappEnquiry}</span>
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          <nav className="container mobile-drawer__nav" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-nav-link ${activeSection === item.id ? 'mobile-nav-link--active' : ''}`}
                onClick={handleNavClick}
              >
                {item.label}
              </a>
            ))}
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold mobile-wa-btn"
              onClick={handleNavClick}
            >
              <MessageCircle size={16} />
              <span>{t.nav.whatsappEnquiry}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
