import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { selectQuizQuestions } from '../data/quizQuestions';
import { useAudio } from '../hooks/useAudio';
import { saveQuizResult } from '../services/api';
import ScrollReveal from './ui/ScrollReveal';
import './Quiz.css';

export default function Quiz() {
  const { t, user } = useApp();
  const { playCorrect, playWrong } = useAudio();
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);

  const startQuiz = () => {
    setQuestions(selectQuizQuestions(12));
    setCurrent(0); setSelected(null); setAnswered(false);
    setAnswers([]); setFinished(false); setReviewMode(false); setStarted(true);
  };

  const handleSelect = (optionIdx) => {
    if (answered) return;
    setSelected(optionIdx);
    setAnswered(true);
    const isCorrect = optionIdx === questions[current].correct;
    if (isCorrect) playCorrect(); else playWrong();
    setAnswers([...answers, { questionId: questions[current].id, selectedOption: optionIdx, isCorrect, difficulty: questions[current].difficulty }]);
  };

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1); setSelected(null); setAnswered(false);
    } else {
      setFinished(true);
      const score = answers.filter(a => a.isCorrect).length + (selected === questions[current].correct ? 1 : 0);
      const finalAnswers = [...answers];
      if (answers.length < questions.length) {
        finalAnswers.push({ questionId: questions[current].id, selectedOption: selected, isCorrect: selected === questions[current].correct, difficulty: questions[current].difficulty });
      }
      // Save to backend
      const breakdown = {
        basic: { correct: finalAnswers.filter(a => a.difficulty === 'basic' && a.isCorrect).length, total: finalAnswers.filter(a => a.difficulty === 'basic').length },
        intermediate: { correct: finalAnswers.filter(a => a.difficulty === 'intermediate' && a.isCorrect).length, total: finalAnswers.filter(a => a.difficulty === 'intermediate').length },
        advanced: { correct: finalAnswers.filter(a => a.difficulty === 'advanced' && a.isCorrect).length, total: finalAnswers.filter(a => a.difficulty === 'advanced').length },
      };
      const badge = score >= 10 ? 'Democracy Champion' : score >= 7 ? 'Active Citizen' : 'Civic Novice';
      try { saveQuizResult({ sessionId: user.sessionId, score, totalQuestions: questions.length, breakdown, badge, answers: finalAnswers }); } catch {}
    }
  };

  const score = answers.filter(a => a.isCorrect).length;
  const badge = score >= 10 ? t('quiz_badge_champion') : score >= 7 ? t('quiz_badge_citizen') : t('quiz_badge_novice');
  const badgeEmoji = score >= 10 ? '🏆' : score >= 7 ? '✊' : '📚';

  const handleShare = () => {
    const text = `🗳️ I scored ${score}/12 on the Matdata Election Quiz! I'm a ${badge}. Test your knowledge too!`;
    navigator.clipboard.writeText(text);
  };

  if (!started) {
    return (
      <section className="section" id="quiz">
        <div className="container">
          <ScrollReveal>
            <p className="section-label">{t('nav_quiz')}</p>
            <h2 className="section-title">{t('quiz_title')}</h2>
            <p className="section-subtitle">{t('quiz_subtitle')}</p>
          </ScrollReveal>
          <div className="quiz-start-box card">
            <span className="quiz-start-icon">🧠</span>
            <h3>12 Questions • 3 Difficulty Levels</h3>
            <p>Basic → Intermediate → Advanced</p>
            <button className="btn btn-primary btn-lg" onClick={startQuiz}>{t('quiz_start')} →</button>
          </div>
        </div>
      </section>
    );
  }

  if (finished && !reviewMode) {
    return (
      <section className="section" id="quiz">
        <div className="container">
          <div className="quiz-results card">
            <span className="quiz-results-emoji">{badgeEmoji}</span>
            <h2>{t('quiz_score')}: {score}/12</h2>
            <span className="badge badge-gold quiz-results-badge">{badge}</span>
            <div className="quiz-breakdown">
              <div className="quiz-breakdown-item"><span>{t('quiz_basic')}</span><span>{answers.filter(a => a.difficulty === 'basic' && a.isCorrect).length}/{answers.filter(a => a.difficulty === 'basic').length}</span></div>
              <div className="quiz-breakdown-item"><span>{t('quiz_intermediate')}</span><span>{answers.filter(a => a.difficulty === 'intermediate' && a.isCorrect).length}/{answers.filter(a => a.difficulty === 'intermediate').length}</span></div>
              <div className="quiz-breakdown-item"><span>{t('quiz_advanced')}</span><span>{answers.filter(a => a.difficulty === 'advanced' && a.isCorrect).length}/{answers.filter(a => a.difficulty === 'advanced').length}</span></div>
            </div>
            <div className="quiz-result-actions">
              <button className="btn btn-secondary btn-sm" onClick={() => setReviewMode(true)}>📋 {t('quiz_review')}</button>
              <button className="btn btn-primary btn-sm" onClick={handleShare}>📋 {t('quiz_share')}</button>
              <button className="btn btn-ghost btn-sm" onClick={startQuiz}>🔄 {t('quiz_retry')}</button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (reviewMode) {
    return (
      <section className="section" id="quiz">
        <div className="container">
          <div className="quiz-review card">
            <h3>{t('quiz_review')}</h3>
            {questions.map((q, i) => {
              const ans = answers[i];
              return (
                <div key={q.id} className={`quiz-review-item ${ans?.isCorrect ? 'quiz-review--correct' : 'quiz-review--wrong'}`}>
                  <p className="quiz-review-q"><strong>Q{i + 1}:</strong> {q.question}</p>
                  <p className="quiz-review-a">Your answer: {q.options[ans?.selectedOption]} {ans?.isCorrect ? '✓' : '✗'}</p>
                  {!ans?.isCorrect && <p className="quiz-review-correct">Correct: {q.options[q.correct]}</p>}
                  <p className="quiz-review-exp">{q.explanation}</p>
                </div>
              );
            })}
            <button className="btn btn-primary" onClick={startQuiz}>🔄 {t('quiz_retry')}</button>
          </div>
        </div>
      </section>
    );
  }

  const q = questions[current];
  const diffColors = { basic: 'badge-green', intermediate: 'badge-yellow', advanced: 'badge-red' };

  return (
    <section className="section" id="quiz">
      <div className="container">
        <div className="quiz-box card">
          <div className="quiz-header">
            <span className="quiz-q-num">{t('quiz_question', { current: current + 1, total: questions.length })}</span>
            <span className={`badge ${diffColors[q.difficulty]}`}>{t(`quiz_${q.difficulty}`)}</span>
          </div>
          <div className="progress-bar quiz-progress"><div className="progress-fill" style={{ width: `${((current + 1) / questions.length) * 100}%` }} /></div>

          <h3 className="quiz-question">{q.question}</h3>
          <div className="quiz-options">
            {q.options.map((opt, i) => {
              let cls = 'quiz-option card';
              if (answered) {
                if (i === q.correct) cls += ' quiz-option--correct';
                else if (i === selected) cls += ' quiz-option--wrong';
              } else if (i === selected) cls += ' quiz-option--selected';
              return (
                <button key={i} className={cls} onClick={() => handleSelect(i)} disabled={answered}>
                  <span className="quiz-option-letter">{String.fromCharCode(65 + i)}</span>
                  {opt}
                </button>
              );
            })}
          </div>

          {answered && (
            <div className={`quiz-feedback ${selected === q.correct ? 'quiz-feedback--correct' : 'quiz-feedback--wrong'}`}>
              <strong>{selected === q.correct ? t('quiz_correct') : t('quiz_wrong')}</strong>
              <p>{q.explanation}</p>
            </div>
          )}

          {answered && (
            <button className="btn btn-primary quiz-next-btn" onClick={handleNext}>
              {current < questions.length - 1 ? `${t('quiz_next')} →` : t('quiz_finish')}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
