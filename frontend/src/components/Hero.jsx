import { useApp } from '../context/AppContext';
import ScrollReveal from './ui/ScrollReveal';
import './Hero.css';

export default function Hero() {
  const { user, t } = useApp();

  return (
    <section className="hero section" id="hero">
      <div className="hero__bg">
        {[...Array(6)].map((_, i) => (
          <span key={i} className={`hero__ballot hero__ballot--${i}`}>🗳️</span>
        ))}
      </div>
      <div className="container hero__content">
        <ScrollReveal>
          {user.name && (
            <p className="hero__greeting">{t('greeting', { name: user.name, state: user.state })}</p>
          )}
          <h1 className="hero__headline">{t('hero_headline')}</h1>
          <p className="hero__subheadline">{t('hero_subheadline', { state: user.state })}</p>
        </ScrollReveal>

        <div className="hero__ctas">
          <ScrollReveal delay={1}>
            <a href="#timeline" className="card hero__cta">
              <span className="hero__cta-icon">📅</span>
              <span className="hero__cta-label">{t('hero_cta_timeline')}</span>
            </a>
          </ScrollReveal>
          <ScrollReveal delay={2}>
            <a href="#chat" className="card hero__cta">
              <span className="hero__cta-icon">🤖</span>
              <span className="hero__cta-label">{t('hero_cta_chat')}</span>
            </a>
          </ScrollReveal>
          <ScrollReveal delay={3}>
            <a href="#quiz" className="card hero__cta">
              <span className="hero__cta-icon">🧠</span>
              <span className="hero__cta-label">{t('hero_cta_quiz')}</span>
            </a>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
