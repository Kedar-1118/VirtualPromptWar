import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { simulationScenarios, budgetImpacts, eligibilityChecks } from '../data/simulationScenarios';
import ScrollReveal from './ui/ScrollReveal';
import './Simulation.css';

export default function Simulation() {
  const { t } = useApp();
  const [round, setRound] = useState(0); // 0=intro, 1-4=rounds
  const [eligAnswers, setEligAnswers] = useState({});
  const [nomination, setNomination] = useState({ name: '', party: '', constituency: 'Kolhapur North' });
  const [budget, setBudget] = useState({ doorToDoor: 35, rallies: 25, socialMedia: 25, printTv: 15 });
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [scenarioAnswers, setScenarioAnswers] = useState([]);
  const [voteScore, setVoteScore] = useState(50000);
  const [showResult, setShowResult] = useState(false);

  const scenarios = useMemo(() => {
    const shuffled = [...simulationScenarios].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 3);
  }, []);

  const totalBudget = budget.doorToDoor + budget.rallies + budget.socialMedia + budget.printTv;

  const calcBudgetScore = () => {
    let score = 0;
    score += budget.doorToDoor * budgetImpacts.doorToDoor.multiplier * 100;
    score += budget.rallies * budgetImpacts.rallies.multiplier * 100;
    score += budget.socialMedia * budgetImpacts.socialMedia.multiplier * 100;
    score += budget.printTv * budgetImpacts.printTv.multiplier * 100;
    return Math.round(score);
  };

  const handleScenarioAnswer = (option) => {
    const newAnswers = [...scenarioAnswers, { scenarioId: scenarios[scenarioIdx].id, optionId: option.id, impact: option.impact }];
    setScenarioAnswers(newAnswers);
    setVoteScore(prev => prev + option.impact * 200);
    if (scenarioIdx < 2) {
      setScenarioIdx(scenarioIdx + 1);
    } else {
      setRound(4);
      setShowResult(true);
    }
  };

  const finalScore = voteScore + calcBudgetScore();
  const opponentScore = 55000 + Math.floor(Math.random() * 10000);
  const won = finalScore > opponentScore;

  const handleShare = () => {
    const text = `🗳️ I ${won ? 'WON' : 'lost'} the Matdata Election Simulation! Score: ${finalScore.toLocaleString()} votes. Try it: matdata.app`;
    navigator.clipboard.writeText(text);
  };

  const reset = () => { setRound(0); setEligAnswers({}); setNomination({ name: '', party: '', constituency: 'Kolhapur North' }); setBudget({ doorToDoor: 35, rallies: 25, socialMedia: 25, printTv: 15 }); setScenarioIdx(0); setScenarioAnswers([]); setVoteScore(50000); setShowResult(false); };

  return (
    <section className="section" id="simulate">
      <div className="container">
        <ScrollReveal>
          <p className="section-label">{t('nav_simulate')}</p>
          <h2 className="section-title">{t('sim_title')}</h2>
          <p className="section-subtitle">{t('sim_subtitle')}</p>
        </ScrollReveal>

        <div className="sim-box card">
          {round > 0 && round <= 4 && (
            <div className="sim-rounds">
              {[1,2,3,4].map(r => (
                <div key={r} className={`sim-round-dot ${round >= r ? 'sim-round-dot--active' : ''}`}>
                  {round > r ? '✓' : r}
                </div>
              ))}
            </div>
          )}

          {round === 0 && (
            <div className="sim-intro">
              <span className="sim-intro-icon">🏛️</span>
              <h3>You are a first-time candidate in Kolhapur North constituency</h3>
              <p>Navigate 4 rounds: nomination, campaign planning, election day decisions, and results. Your choices determine if you win!</p>
              <button className="btn btn-primary btn-lg" onClick={() => setRound(1)}>{t('sim_start')} →</button>
            </div>
          )}

          {round === 1 && (
            <div className="sim-round">
              <h3>Round 1: {t('sim_round1')}</h3>
              <div className="sim-elig-checks">
                {eligibilityChecks.map((check, i) => (
                  <div key={i} className="sim-elig-item">
                    <p>{check.question}</p>
                    <div className="onboard-btn-group">
                      <button className={`btn btn-sm ${eligAnswers[i] === true ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setEligAnswers({...eligAnswers, [i]: true})}>Yes</button>
                      <button className={`btn btn-sm ${eligAnswers[i] === false ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setEligAnswers({...eligAnswers, [i]: false})}>No</button>
                    </div>
                    {eligAnswers[i] !== undefined && eligAnswers[i] !== check.correctAnswer && (
                      <p className="sim-elig-rule">⚠️ {check.rule}</p>
                    )}
                  </div>
                ))}
              </div>
              <div className="sim-nom-form">
                <input className="input" placeholder="Your candidate name" value={nomination.name} onChange={e => setNomination({...nomination, name: e.target.value})} />
                <input className="input" placeholder="Party name (or Independent)" value={nomination.party} onChange={e => setNomination({...nomination, party: e.target.value})} />
              </div>
              <button className="btn btn-primary" onClick={() => setRound(2)} disabled={Object.keys(eligAnswers).length < 4 || !nomination.name}>
                {t('sim_submit')} — File Nomination 📝
              </button>
              {Object.keys(eligAnswers).length >= 4 && nomination.name && (
                <div className="sim-stamp">✅ NOMINATION ACCEPTED</div>
              )}
            </div>
          )}

          {round === 2 && (
            <div className="sim-round">
              <h3>Round 2: {t('sim_round2')}</h3>
              <p className="sim-budget-total">{t('sim_budget_total')} — Allocate your spending (%)</p>
              {Object.entries(budgetImpacts).map(([key, info]) => (
                <div key={key} className="sim-slider-group">
                  <label>{info.label}: {budget[key]}%</label>
                  <input type="range" min="0" max="60" value={budget[key]}
                    onChange={e => setBudget({...budget, [key]: parseInt(e.target.value)})} />
                  <span className="sim-slider-tip">{info.description}</span>
                </div>
              ))}
              <p className={`sim-budget-check ${totalBudget !== 100 ? 'sim-budget-warn' : ''}`}>
                Total: {totalBudget}% {totalBudget !== 100 && '(Must equal 100%)'}
              </p>
              <button className="btn btn-primary" onClick={() => { setVoteScore(50000 + calcBudgetScore()); setRound(3); }} disabled={totalBudget !== 100}>
                {t('sim_next_round')} →
              </button>
            </div>
          )}

          {round === 3 && (
            <div className="sim-round">
              <h3>Round 3: {t('sim_round3')}</h3>
              <p>Scenario {scenarioIdx + 1} of 3</p>
              <div className="sim-scenario">
                <h4>{scenarios[scenarioIdx].title}</h4>
                <p>{scenarios[scenarioIdx].description}</p>
                <div className="sim-options">
                  {scenarios[scenarioIdx].options.map(opt => (
                    <button key={opt.id} className="card sim-option" onClick={() => handleScenarioAnswer(opt)}>
                      {opt.text}
                    </button>
                  ))}
                </div>
              </div>
              {scenarioAnswers.length > scenarioIdx && (
                <div className={`sim-feedback ${scenarioAnswers[scenarioIdx]?.impact > 0 ? 'sim-feedback--good' : 'sim-feedback--bad'}`}>
                  {scenarios[scenarioIdx].options.find(o => o.id === scenarioAnswers[scenarioIdx]?.optionId)?.explanation}
                </div>
              )}
            </div>
          )}

          {round === 4 && (
            <div className="sim-round sim-results">
              <h3>{won ? t('sim_win') : t('sim_lose')}</h3>
              <div className="sim-score-row">
                <div className="sim-score-card"><span>You</span><strong>{finalScore.toLocaleString()}</strong><small>{t('sim_votes')}</small></div>
                <span className="sim-vs">VS</span>
                <div className="sim-score-card"><span>Opponent</span><strong>{opponentScore.toLocaleString()}</strong><small>{t('sim_votes')}</small></div>
              </div>
              <div className="sim-breakdown">
                <p>Campaign strategy score: {calcBudgetScore().toLocaleString()}</p>
                <p>Election day decisions: {scenarioAnswers.reduce((a, b) => a + b.impact * 200, 0).toLocaleString()}</p>
              </div>
              <div className="sim-result-actions">
                <button className="btn btn-primary" onClick={handleShare}>📋 {t('sim_share')}</button>
                <button className="btn btn-secondary" onClick={reset}>🔄 {t('sim_restart')}</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
