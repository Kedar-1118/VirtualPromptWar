import { useApp } from '../context/AppContext';
import './Footer.css';

export default function Footer() {
  const { t, language, setLanguage } = useApp();

  const langOptions = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिंदी' },
    { code: 'mr', label: 'मराठी' },
  ];

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">🗳️ {t('logo_devanagari')} | {t('app_title')}</span>
          <p className="footer__powered">{t('footer_powered')}</p>
        </div>

        <div className="footer__links">
          <a href="https://eci.gov.in/" target="_blank" rel="noopener noreferrer">{t('footer_eci')}</a>
          <a href="tel:1950">{t('footer_helpline')}</a>
          <a href="https://www.nvsp.in/" target="_blank" rel="noopener noreferrer">{t('footer_nvsp')}</a>
        </div>

        <div className="footer__lang">
          {langOptions.map(opt => (
            <button key={opt.code}
              className={`btn btn-ghost btn-sm ${language === opt.code ? 'footer__lang-active' : ''}`}
              onClick={() => setLanguage(opt.code)}>
              {opt.label}
            </button>
          ))}
        </div>

        <p className="footer__copy">© 2026 Matdata. Built for civic education. Not affiliated with ECI.</p>
      </div>
    </footer>
  );
}
