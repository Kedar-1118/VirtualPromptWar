import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import ConfettiCanvas from './ui/ConfettiCanvas';
import ScrollReveal from './ui/ScrollReveal';
import './VotingTracker.css';

const trackerSteps = [
  { id: 0, icon: '🔍', link: 'https://electoralsearch.eci.gov.in/', linkText: 'electoralsearch.eci.gov.in', howTo: 'Enter your name, state, and details to find yourself on the electoral roll.' },
  { id: 1, icon: '📝', link: 'https://www.nvsp.in/', linkText: 'nvsp.in', howTo: 'Fill Form 6 online to register as a new voter or Form 8A to update details.' },
  { id: 2, icon: '📍', link: 'https://electoralsearch.eci.gov.in/', linkText: 'ECI Booth Locator', howTo: 'Search your name on electoralsearch to find your assigned polling station and booth number.' },
  { id: 3, icon: '🪪', link: 'https://www.nvsp.in/', linkText: 'NVSP Portal', howTo: 'Download e-EPIC from nvsp.in or collect physical card. 12 alternative IDs accepted: Aadhaar, Passport, PAN, etc.' },
  { id: 4, icon: '📅', link: 'https://eci.gov.in/', linkText: 'eci.gov.in', howTo: 'Check the ECI website or Voter Helpline App for your constituency polling date.' },
  { id: 5, icon: '🗳️', link: '#', linkText: 'Polling Day', howTo: 'Carry your ID, go to your booth between 7AM-6PM, vote, and get your finger inked!' },
];

export default function VotingTracker() {
  const { t } = useApp();
  const [completed, setCompleted] = useLocalStorage('matdata_tracker', []);
  const [showConfetti, setShowConfetti] = useState(false);

  const toggleStep = (id) => {
    let updated;
    if (completed.includes(id)) {
      updated = completed.filter(x => x !== id);
    } else {
      updated = [...completed, id];
    }
    setCompleted(updated);
    if (updated.length === trackerSteps.length) {
      setShowConfetti(true);
    }
  };

  const stepKeys = ['tracker_step1', 'tracker_step2', 'tracker_step3', 'tracker_step4', 'tracker_step5', 'tracker_step6'];
  const descKeys = ['tracker_step1_desc', 'tracker_step2_desc', 'tracker_step3_desc', 'tracker_step4_desc', 'tracker_step5_desc', 'tracker_step6_desc'];

  return (
    <section className="section" id="tracker">
      <div className="container">
        <ScrollReveal>
          <p className="section-label">{t('nav_tracker')}</p>
          <h2 className="section-title">{t('tracker_title')}</h2>
          <p className="section-subtitle">{t('tracker_subtitle')}</p>
        </ScrollReveal>

        <div className="tracker-box">
          <div className="tracker-progress-bar">
            <p>{t('tracker_progress', { done: completed.length, total: trackerSteps.length })}</p>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${(completed.length / trackerSteps.length) * 100}%` }} />
            </div>
          </div>

          <div className="tracker-steps">
            {trackerSteps.map((step, i) => {
              const isDone = completed.includes(step.id);
              return (
                <ScrollReveal key={step.id} delay={Math.min(i + 1, 4)}>
                  <div className={`card tracker-step ${isDone ? 'tracker-step--done' : ''}`}>
                    <div className="tracker-step-header">
                      <span className="tracker-step-icon">{step.icon}</span>
                      <div className="tracker-step-info">
                        <h4>{t(stepKeys[i])}</h4>
                        <p>{t(descKeys[i])}</p>
                      </div>
                      <button className={`btn btn-sm ${isDone ? 'btn-primary' : 'btn-secondary'}`} onClick={() => toggleStep(step.id)}>
                        {isDone ? t('tracker_completed') : t('tracker_mark_done')}
                      </button>
                    </div>
                    <div className="tracker-step-details">
                      <p className="tracker-howto">{step.howTo}</p>
                      {step.link !== '#' && (
                        <a href={step.link} target="_blank" rel="noopener noreferrer" className="tracker-link">
                          🔗 {step.linkText}
                        </a>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
      <ConfettiCanvas active={showConfetti} onComplete={() => setShowConfetti(false)} />
    </section>
  );
}
