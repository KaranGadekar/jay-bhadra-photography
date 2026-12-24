import { Globe, ArrowRight } from 'lucide-react';
import { GMC_CONFIG } from '../data/config';
import { Language, TRANSLATIONS } from '../data/translations';

interface Props {
  lang: Language;
  compact: boolean;
}

export function GmcAnnouncementBar({ lang, compact }: Props) {
  const t = TRANSLATIONS[lang];

  return (
    <div className={`gmc-bar ${compact ? 'gmc-bar--compact' : ''}`} role="banner">
      <div className="gmc-bar__inner container">
        <a
          href={GMC_CONFIG.url}
          target="_blank"
          rel="noopener noreferrer"
          className="gmc-bar__brand"
          aria-label="Visit Gadekar Market Complex Website"
        >
          <span className="gmc-bar__icon" aria-hidden="true">
            <Globe size={compact ? 15 : 17} />
          </span>
          <span className="gmc-bar__text">
            <span className="gmc-bar__headline">
              <span className="gmc-bar__star" aria-hidden="true">✦</span>
              <span className="gmc-bar__prefix">WEBSITE DESIGNED &amp; DEVELOPED BY</span>
              <strong className="gmc-bar__highlight">GADEKAR MARKET COMPLEX</strong>
            </span>
            {!compact && <span className="gmc-bar__tagline">{t.gmcTopTagline}</span>}
          </span>
        </a>

        <div className="gmc-bar__actions">
          {!compact && (
            <a
              href={GMC_CONFIG.url}
              target="_blank"
              rel="noopener noreferrer"
              className="gmc-bar__secondary"
            >
              {t.gmcCtaSecondary}
            </a>
          )}
          <a
            href={GMC_CONFIG.url}
            target="_blank"
            rel="noopener noreferrer"
            className="gmc-bar__cta"
          >
            <span>GET YOUR WEBSITE</span>
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
