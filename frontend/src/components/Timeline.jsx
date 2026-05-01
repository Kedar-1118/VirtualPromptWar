import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { timelinePhases } from '../data/timelinePhases';
import ScrollReveal from './ui/ScrollReveal';
import './Timeline.css';

export default function Timeline() {
  const { t, language, setChatPrefill } = useApp();
  const [expandedId, setExpandedId] = useState(null);

  const getTitle = (phase) => language === 'hi' ? (phase.titleHi || phase.title) : language === 'mr' ? (phase.titleMr || phase.title) : phase.title;

  const handleAskAI = (phase) => {
    setChatPrefill(`Tell me more about the "${phase.title}" phase of Indian elections. What happens during this phase, who is responsible, and what are the key rules?`);
    document.getElementById('chat')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section" id="timeline">
      <div className="container">
        <ScrollReveal>
          <p className="section-label">{t('nav_timeline')}</p>
          <h2 className="section-title">{t('timeline_title')}</h2>
          <p className="section-subtitle">{t('timeline_subtitle')}</p>
        </ScrollReveal>

        <div className="timeline">
          <div className="timeline__line" />
          {timelinePhases.map((phase, i) => (
            <ScrollReveal key={phase.id} delay={Math.min(i % 4 + 1, 4)}>
              <div className={`timeline__item ${expandedId === phase.id ? 'timeline__item--expanded' : ''}`}>
                <div className="timeline__marker">
                  <span className="timeline__icon">{phase.icon}</span>
                </div>
                <div className="timeline__card card" onClick={() => setExpandedId(expandedId === phase.id ? null : phase.id)}>
                  <div className="timeline__header">
                    <div className="timeline__phase-num">Phase {phase.id}</div>
                    <h3 className="timeline__title">{getTitle(phase)}</h3>
                    <span className="timeline__duration badge badge-gold">{phase.duration}</span>
                    <span className="timeline__expand-icon">{expandedId === phase.id ? '−' : '+'}</span>
                  </div>
                  <p className="timeline__desc">{phase.description}</p>

                  {expandedId === phase.id && (
                    <div className="timeline__details">
                      <div className="timeline__detail-group">
                        <h4>👥 {t('timeline_responsible')}</h4>
                        <ul>{phase.responsible.map((r, j) => <li key={j}>{r}</li>)}</ul>
                      </div>
                      <div className="timeline__detail-group">
                        <h4>📜 {t('timeline_rules')}</h4>
                        <ul>{phase.keyRules.map((r, j) => <li key={j}>{r}</li>)}</ul>
                      </div>
                      <div className="timeline__detail-group">
                        <h4>⚖️ {t('timeline_article')}</h4>
                        <p className="timeline__article">{phase.constitutionalArticle}</p>
                      </div>
                      {phase.funFact && (
                        <div className="timeline__funfact">
                          <strong>{t('timeline_fun_fact')}:</strong> {phase.funFact}
                        </div>
                      )}
                      <button className="btn btn-secondary btn-sm" onClick={(e) => { e.stopPropagation(); handleAskAI(phase); }}>
                        🤖 {t('timeline_ask_ai')}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* ============================================ */}
      {/* FUTURE FEATURE: INTERACTIVE ELECTION MAP     */}
      {/* ============================================ */}
      {/*
        Integration Plan:
        - Use D3.js + TopoJSON for India state/constituency map
        - Data: Pass `userState` variable to highlight user's state
        - Features to add: constituency click, party heatmap, turnout overlay
        - API hook: electiondata variable ready at window.electionMapData
        - Trigger: call initElectionMap(userState, electionMapData) to activate
      */}
      <section id="election-map-placeholder" style={{ display: 'none' }}>
        {/* Map component will mount here */}
      </section>
    </section>
  );
}
