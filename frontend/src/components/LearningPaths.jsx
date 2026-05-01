import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { learningTracks } from '../data/learningTracks';
import ScrollReveal from './ui/ScrollReveal';
import './LearningPaths.css';

export default function LearningPaths() {
  const { t, language, user } = useApp();
  const [progress, setProgress] = useLocalStorage('matdata_learning', {});
  const [activeTrack, setActiveTrack] = useState(null);
  const [activeStep, setActiveStep] = useState(0);

  const getTrackTitle = (track) => language === 'hi' ? (track.titleHi || track.title) : language === 'mr' ? (track.titleMr || track.title) : track.title;
  const getStepTitle = (step) => language === 'hi' ? (step.titleHi || step.title) : language === 'mr' ? (step.titleMr || step.title) : step.title;

  const getCompleted = (trackId) => progress[trackId]?.completed || [];
  const markCompleted = (trackId, stepId) => {
    const current = getCompleted(trackId);
    if (!current.includes(stepId)) {
      setProgress({ ...progress, [trackId]: { completed: [...current, stepId], lastStep: stepId } });
    }
  };

  const track = activeTrack ? learningTracks.find(t => t.id === activeTrack) : null;

  if (track) {
    const step = track.steps[activeStep];
    const completed = getCompleted(track.id);
    return (
      <section className="section" id="learn">
        <div className="container">
          <button className="btn btn-ghost" onClick={() => { setActiveTrack(null); setActiveStep(0); }}>
            ← {t('learn_back_tracks')}
          </button>
          <div className="learn-track-header">
            <span className="learn-track-icon">{track.icon}</span>
            <h2>{getTrackTitle(track)}</h2>
            <div className="progress-bar" style={{ maxWidth: 300 }}>
              <div className="progress-fill" style={{ width: `${(completed.length / track.steps.length) * 100}%` }} />
            </div>
            <span className="learn-track-progress">{t('learn_steps', { completed: completed.length, total: track.steps.length })}</span>
          </div>

          <div className="learn-step-nav">
            {track.steps.map((s, i) => (
              <button key={s.id} className={`learn-step-dot ${i === activeStep ? 'learn-step-dot--active' : ''} ${completed.includes(s.id) ? 'learn-step-dot--done' : ''}`}
                onClick={() => setActiveStep(i)}>{i + 1}</button>
            ))}
          </div>

          <div className="learn-step-card card" key={activeStep}>
            <span className="learn-step-icon">{step.icon}</span>
            <h3>{getStepTitle(step)}</h3>
            <p className="learn-step-content">{step.content}</p>
            {step.funFact && (
              <div className="learn-funfact">{t('learn_fun_fact')}: {step.funFact}</div>
            )}
            <div className="learn-step-actions">
              <button className="btn btn-ghost btn-sm" disabled={activeStep === 0}
                onClick={() => setActiveStep(activeStep - 1)}>← {t('learn_prev')}</button>
              {activeStep < track.steps.length - 1 ? (
                <button className="btn btn-primary btn-sm" onClick={() => { markCompleted(track.id, step.id); setActiveStep(activeStep + 1); }}>
                  {t('learn_next')} →
                </button>
              ) : (
                <button className="btn btn-primary btn-sm" onClick={() => { markCompleted(track.id, step.id); setActiveTrack(null); }}>
                  ✓ {t('learn_complete')}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section" id="learn">
      <div className="container">
        <ScrollReveal>
          <p className="section-label">{t('nav_learn')}</p>
          <h2 className="section-title">{t('learn_title')}</h2>
          <p className="section-subtitle">{t('learn_subtitle')}</p>
        </ScrollReveal>

        <div className="learn-grid">
          {learningTracks.map((track, i) => {
            const completed = getCompleted(track.id);
            const isDone = completed.length === track.steps.length;
            return (
              <ScrollReveal key={track.id} delay={i + 1}>
                <div className="card learn-card" onClick={() => { setActiveTrack(track.id); setActiveStep(progress[track.id]?.lastStep || 0); }}
                  style={{ borderTopColor: track.color }}>
                  <span className="learn-card-icon">{track.icon}</span>
                  <h3>{getTrackTitle(track)}</h3>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${(completed.length / track.steps.length) * 100}%`, background: track.color }} />
                  </div>
                  <p className="learn-card-progress">{t('learn_steps', { completed: completed.length, total: track.steps.length })}</p>
                  <button className="btn btn-primary btn-sm">
                    {isDone ? `✓ ${t('learn_complete')}` : completed.length > 0 ? t('learn_continue') : t('learn_start')}
                  </button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
