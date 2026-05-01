import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { factCheck } from '../services/api';
import ScrollReveal from './ui/ScrollReveal';
import './FactCheck.css';

export default function FactCheck() {
  const { t, apiStatus } = useApp();
  const [claim, setClaim] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const examples = [t('factcheck_example_1'), t('factcheck_example_2'), t('factcheck_example_3')];

  const handleCheck = async (text) => {
    const c = (text || claim).trim();
    if (!c || loading) return;
    setClaim(c);
    setLoading(true);
    setResult(null);
    setError('');
    try {
      const data = await factCheck(c);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Fact-check failed. Please try again.');
    }
    setLoading(false);
  };

  const verdictColors = { TRUE: 'badge-green', FALSE: 'badge-red', 'PARTIALLY TRUE': 'badge-yellow', MISLEADING: 'badge-yellow' };

  return (
    <section className="section" id="factcheck">
      <div className="container">
        <ScrollReveal>
          <p className="section-label">{t('nav_factcheck')}</p>
          <h2 className="section-title">{t('factcheck_title')}</h2>
          <p className="section-subtitle">{t('factcheck_subtitle')}</p>
        </ScrollReveal>

        <div className="factcheck-box card">
          {!apiStatus.configured && <div className="chat-notice">{t('chat_no_key')}</div>}
          <div className="factcheck-input-row">
            <input type="text" className="input" placeholder={t('factcheck_placeholder')}
              value={claim} onChange={e => setClaim(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleCheck()}
              disabled={loading || !apiStatus.configured} />
            <button className="btn btn-primary" onClick={() => handleCheck()}
              disabled={loading || !claim.trim() || !apiStatus.configured}>
              {loading ? <span className="spinner" /> : t('factcheck_submit')}
            </button>
          </div>
          <div className="factcheck-examples">
            <span>Try:</span>
            {examples.map((ex, i) => (
              <button key={i} className="chat-chip" onClick={() => handleCheck(ex)}>"{ex}"</button>
            ))}
          </div>

          {error && <div className="chat-error">{error}</div>}

          {result && (
            <div className="factcheck-result">
              <div className="factcheck-verdict-row">
                <span className={`badge factcheck-verdict-badge ${verdictColors[result.verdict] || 'badge-yellow'}`}>
                  {result.verdict}
                </span>
                <span className="badge badge-gold">{t('factcheck_confidence')}: {result.confidence}</span>
              </div>
              <p className="factcheck-claim">"{result.claim}"</p>
              <div className="factcheck-detail">
                <h4>📋 Explanation</h4>
                <p>{result.explanation}</p>
              </div>
              <div className="factcheck-detail">
                <h4>📎 {t('factcheck_source')}</h4>
                <p>{result.official_source}</p>
              </div>
              <div className="factcheck-detail">
                <h4>⚠️ {t('factcheck_nuance')}</h4>
                <p>{result.nuance}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
