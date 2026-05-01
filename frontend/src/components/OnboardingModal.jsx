import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { indianStates } from '../data/states';
import { saveUser } from '../services/api';
import './OnboardingModal.css';

export default function OnboardingModal() {
  const { user, setUser, t, language } = useApp();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    state: 'Maharashtra', age: '', isCitizen: null, isRegistered: 'unknown', name: '',
  });

  if (user.onboardingComplete) return null;

  const getStateName = (s) => {
    const st = indianStates.find(x => x.name === s);
    if (!st) return s;
    if (language === 'hi') return st.nameHi || st.name;
    if (language === 'mr') return st.nameMr || st.name;
    return st.name;
  };

  const computeEligibility = () => {
    const age = parseInt(formData.age);
    if (!age || age < 18) return 'not-eligible';
    if (formData.isCitizen === false) return 'not-eligible';
    if (formData.isRegistered === 'yes') return 'eligible-registered';
    return 'eligible-not-registered';
  };

  const handleFinish = async () => {
    const eligibilityStatus = computeEligibility();
    const age = parseInt(formData.age) || null;
    const userData = {
      ...user,
      name: formData.name || '',
      state: formData.state,
      age,
      isEligible: age >= 18 && formData.isCitizen !== false,
      isRegistered: formData.isRegistered,
      eligibilityStatus,
      onboardingComplete: true,
    };
    setUser(userData);
    try { await saveUser(userData); } catch {}
  };

  const yearsLeft = formData.age && parseInt(formData.age) < 18 ? 18 - parseInt(formData.age) : 0;

  return (
    <div className="onboard-overlay">
      <div className="onboard-modal">
        <div className="onboard-progress">
          {[1, 2, 3].map(s => (
            <div key={s} className={`onboard-dot ${step >= s ? 'onboard-dot--active' : ''}`} />
          ))}
        </div>

        <div className="onboard-content">
          {step === 1 && (
            <div className="onboard-step" key="step1">
              <h2>{t('onboard_welcome')}</h2>
              <p className="onboard-question">{t('onboard_step1_title')}</p>
              <select
                className="select"
                value={formData.state}
                onChange={e => setFormData({ ...formData, state: e.target.value })}
              >
                {indianStates.map(s => (
                  <option key={s.code} value={s.name}>{s.name}</option>
                ))}
              </select>
              <button className="btn btn-primary btn-lg onboard-next" onClick={() => setStep(2)}>
                {t('onboard_next')} →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="onboard-step" key="step2">
              <h2>{t('onboard_step2_title')}</h2>

              <div className="onboard-field">
                <label>{t('onboard_age_label')}</label>
                <input
                  type="number" className="input" min="1" max="120" placeholder="e.g. 22"
                  value={formData.age} onChange={e => setFormData({ ...formData, age: e.target.value })}
                />
              </div>

              {formData.age && parseInt(formData.age) < 18 && (
                <div className="onboard-info-card onboard-info--yellow">
                  <span className="onboard-info-icon">⏳</span>
                  <p>{t('onboard_years_left', { years: yearsLeft })}</p>
                  <p className="onboard-info-sub">Don't worry! You can still learn about elections and be ready when the time comes.</p>
                </div>
              )}

              {formData.age && parseInt(formData.age) >= 18 && (
                <>
                  <div className="onboard-field">
                    <label>{t('onboard_citizen_label')}</label>
                    <div className="onboard-btn-group">
                      <button className={`btn ${formData.isCitizen === true ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                        onClick={() => setFormData({ ...formData, isCitizen: true })}>{t('yes')}</button>
                      <button className={`btn ${formData.isCitizen === false ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                        onClick={() => setFormData({ ...formData, isCitizen: false })}>{t('no')}</button>
                    </div>
                  </div>

                  {formData.isCitizen === true && (
                    <div className="onboard-field">
                      <label>{t('onboard_registered_label')}</label>
                      <div className="onboard-btn-group">
                        <button className={`btn ${formData.isRegistered === 'yes' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                          onClick={() => setFormData({ ...formData, isRegistered: 'yes' })}>{t('yes')}</button>
                        <button className={`btn ${formData.isRegistered === 'no' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                          onClick={() => setFormData({ ...formData, isRegistered: 'no' })}>{t('no')}</button>
                        <button className={`btn ${formData.isRegistered === 'unknown' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                          onClick={() => setFormData({ ...formData, isRegistered: 'unknown' })}>{t('dont_know')}</button>
                      </div>
                    </div>
                  )}
                </>
              )}

              <div className="onboard-actions">
                <button className="btn btn-ghost" onClick={() => setStep(1)}>← {t('onboard_back')}</button>
                <button className="btn btn-primary" onClick={() => setStep(3)}
                  disabled={!formData.age}>{t('onboard_next')} →</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="onboard-step" key="step3">
              <h2>{t('onboard_step3_title')}</h2>
              <div className="onboard-field">
                <label>{t('onboard_name_label')}</label>
                <input type="text" className="input" placeholder={t('onboard_name_placeholder')}
                  value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
              </div>

              <div className="onboard-preview-card">
                <div className="onboard-preview-badge">
                  {computeEligibility() === 'eligible-registered' && <span className="badge badge-green">{t('onboard_eligible_registered')}</span>}
                  {computeEligibility() === 'eligible-not-registered' && <span className="badge badge-yellow">{t('onboard_eligible_unregistered')}</span>}
                  {computeEligibility() === 'not-eligible' && <span className="badge badge-red">{t('onboard_not_eligible')}</span>}
                </div>
                <p className="onboard-preview-text">
                  {formData.name ? `Welcome, ${formData.name}!` : 'Welcome!'} Ready to explore {getStateName(formData.state)} elections.
                </p>
              </div>

              <div className="onboard-actions">
                <button className="btn btn-ghost" onClick={() => setStep(2)}>← {t('onboard_back')}</button>
                <button className="btn btn-primary btn-lg" onClick={handleFinish}>
                  {t('onboard_finish')} 🗳️
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
