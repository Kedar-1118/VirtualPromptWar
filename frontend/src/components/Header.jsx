import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import Badge from './ui/Badge';
import SettingsModal from './ui/SettingsModal';
import './Header.css';

export default function Header() {
  const { user, language, setLanguage, t } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#timeline', label: t('nav_timeline') },
    { href: '#learn', label: t('nav_learn') },
    { href: '#chat', label: t('nav_chat') },
    { href: '#quiz', label: t('nav_quiz') },
    { href: '#simulate', label: t('nav_simulate') },
    { href: '#factcheck', label: t('nav_factcheck') },
  ];

  const langOptions = [
    { code: 'en', label: 'EN' },
    { code: 'hi', label: 'हि' },
    { code: 'mr', label: 'मरा' },
  ];

  return (
    <>
      <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
        <div className="header__inner container">
          <a href="#" className="header__logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span className="header__logo-devanagari">{t('logo_devanagari')}</span>
            <span className="header__logo-divider">|</span>
            <div className="header__logo-text">
              <span className="header__logo-title">{t('app_title')}</span>
              <span className="header__logo-subtitle">{t('app_subtitle')}</span>
            </div>
          </a>

          <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}>
            {navLinks.map(link => (
              <a key={link.href} href={link.href} className="header__nav-link" onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header__actions">
            {user.onboardingComplete && <Badge />}
            <div className="header__lang-toggle">
              {langOptions.map(opt => (
                <button
                  key={opt.code}
                  className={`header__lang-btn ${language === opt.code ? 'header__lang-btn--active' : ''}`}
                  onClick={() => setLanguage(opt.code)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <button className="header__settings-btn" onClick={() => setSettingsOpen(true)} title="Settings">
              ⚙️
            </button>
            <button className="header__menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
              <span className={`hamburger ${menuOpen ? 'hamburger--open' : ''}`}>
                <span /><span /><span />
              </span>
            </button>
          </div>
        </div>
      </header>
      <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
}
