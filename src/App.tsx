import { useEffect, useRef, useState } from 'react';
import { Language } from './data/translations';
import { GmcAnnouncementBar } from './components/GmcAnnouncementBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { VideoShowreel } from './components/VideoShowreel';
import { Packages } from './components/Packages';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingButtons } from './components/FloatingButtons';

const STORAGE_KEY = 'jbp_lang';

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'en' ? 'en' : 'mr';
    } catch {
      return 'mr';
    }
  });

  const [gmcCompact, setGmcCompact] = useState(false);
  const [topHeight, setTopHeight] = useState(118);
  const [activeSection, setActiveSection] = useState('home');
  const topStackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const el = topStackRef.current;
    if (!el) return;
    const updateHeight = () => {
      const h = Math.round(el.getBoundingClientRect().height);
      if (h > 0) setTopHeight(h);
    };
    updateHeight();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateHeight);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, [lang, gmcCompact]);

  useEffect(() => {
    const onScroll = () => {
      setGmcCompact(window.scrollY > 80);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'services', 'portfolio', 'showreel', 'packages', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-shell">
      <div
        ref={topStackRef}
        className="top-sticky-stack"
        style={{ ['--top-offset' as string]: `${topHeight}px` }}
      >
        <GmcAnnouncementBar lang={lang} compact={gmcCompact} />
        <Header
          lang={lang}
          onToggleLang={setLang}
          activeSection={activeSection}
          gmcCompact={gmcCompact}
        />
      </div>

      <main>
        <Hero lang={lang} />
        <About lang={lang} />
        <Services lang={lang} />
        <Portfolio lang={lang} />
        <VideoShowreel lang={lang} />
        <Packages lang={lang} />
        <WhyChooseUs lang={lang} />
        <Contact lang={lang} />
      </main>

      <Footer lang={lang} />
      <FloatingButtons lang={lang} />
    </div>
  );
}

export default App;
