import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import type { Store } from '../store/StoreContext';
import { useStudyStats } from '../store/StudyStatsContext';
import { DEFAULT_STUDY_SETTINGS, type StudySettings } from '../types';
import { buildStudyDeck } from '../utils/studyDeck';
import {
  recordLifetimeAnswer,
  type StudyStatsData,
} from '../storage/studyStats';
import {
  buildSmartStudySummary,
  pickWeightedCard,
  recordAnswer,
  type SessionStatsMap,
  type SmartStudySummary,
} from '../utils/smartStudy';
import './SmartStudySessionPage.css';

interface SmartStudySessionPageProps {
  store: Store;
}

function lifetimeToWeightMap(data: StudyStatsData): SessionStatsMap {
  return new Map(Object.entries(data.cards));
}

export function SmartStudySessionPage({ store }: SmartStudySessionPageProps) {
  const navigate = useNavigate();
  const { data } = store;
  const { weakCardIds, stats: lifetimeStats, recordAnswer: persistAnswer } =
    useStudyStats();

  const settings: StudySettings = useMemo(() => {
    try {
      const raw = sessionStorage.getItem('study-settings');
      if (raw) return JSON.parse(raw) as StudySettings;
    } catch {
      /* fall through */
    }
    return DEFAULT_STUDY_SETTINGS;
  }, []);

  const deck = useMemo(
    () => buildStudyDeck(data, { ...settings, randomize: false }, weakCardIds),
    [data, settings, weakCardIds]
  );

  const [stats, setStats] = useState<SessionStatsMap>(() => new Map());
  const [current, setCurrent] = useState<ReturnType<typeof buildStudyDeck>[0] | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [finished, setFinished] = useState(false);
  const [summary, setSummary] = useState<SmartStudySummary | null>(null);

  useEffect(() => {
    if (deck.length > 0 && current === null && !finished) {
      setCurrent(
        pickWeightedCard(deck, lifetimeToWeightMap(lifetimeStats))
      );
    }
  }, [deck, current, finished, lifetimeStats]);

  const handleAnswer = useCallback(
    (correct: boolean) => {
      if (!current || !flipped) return;
      const nextStats = recordAnswer(stats, current.card.id, correct);
      const updatedLifetime = recordLifetimeAnswer(
        lifetimeStats,
        current.card.id,
        correct
      );
      persistAnswer(current.card.id, correct);
      setStats(nextStats);
      setCurrent(
        pickWeightedCard(
          deck,
          lifetimeToWeightMap(updatedLifetime),
          current.card.id
        )
      );
      setFlipped(false);
    },
    [current, flipped, stats, lifetimeStats, persistAnswer, deck]
  );

  const handleFinish = useCallback(() => {
    setSummary(buildSmartStudySummary(deck, stats));
    setFinished(true);
  }, [deck, stats]);

  const handleFlip = useCallback(() => {
    setFlipped((f) => !f);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (finished) return;

      if (e.key === ' ' || e.key === 'Enter') {
        if (!flipped) {
          e.preventDefault();
          handleFlip();
        }
      } else if (flipped) {
        if (e.key === '1' || e.key === 'ArrowLeft') {
          e.preventDefault();
          handleAnswer(false);
        } else if (e.key === '2' || e.key === 'ArrowRight') {
          e.preventDefault();
          handleAnswer(true);
        }
      } else if (e.key === 'Escape') {
        handleFinish();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [finished, flipped, handleFlip, handleAnswer, handleFinish]);

  if (deck.length === 0) {
    return (
      <Layout backTo="/study/smart" backLabel="Smart Study Setup">
        <GlassCard padding="lg" className="smart-study__empty">
          <p>
            {settings.weakCardsOnly
              ? 'No weak cards in your current selection. Turn off "Weak cards only" or use Smart Study to track mistakes.'
              : 'No cards available with your current selection.'}
          </p>
          <GlassButton onClick={() => navigate('/study/smart')}>
            Back to Setup
          </GlassButton>
        </GlassCard>
      </Layout>
    );
  }

  if (finished && summary) {
    return (
      <Layout>
        <div className="smart-study__summary animate-scale-in">
          <header className="smart-study__summary-header">
            <h1 className="smart-study__summary-title">Session Summary</h1>
            <p className="smart-study__summary-subtitle">
              {summary.totalAnswers} answer{summary.totalAnswers !== 1 ? 's' : ''}{' '}
              · {summary.uniqueCardsSeen} of {summary.deckSize} cards seen
            </p>
          </header>

          <div className="smart-study__stats">
            <GlassCard padding="md" className="smart-study__stat">
              <span className="smart-study__stat-value smart-study__stat-value--correct">
                {summary.correctAnswers}
              </span>
              <span className="smart-study__stat-label">Correct</span>
            </GlassCard>
            <GlassCard padding="md" className="smart-study__stat">
              <span className="smart-study__stat-value smart-study__stat-value--incorrect">
                {summary.incorrectAnswers}
              </span>
              <span className="smart-study__stat-label">Incorrect</span>
            </GlassCard>
            <GlassCard padding="md" className="smart-study__stat">
              <span className="smart-study__stat-value">
                {summary.totalAnswers > 0
                  ? Math.round(
                      (summary.correctAnswers / summary.totalAnswers) * 100
                    )
                  : 0}
                %
              </span>
              <span className="smart-study__stat-label">Accuracy</span>
            </GlassCard>
          </div>

          {summary.needsWork.length > 0 ? (
            <section className="smart-study__section">
              <h2 className="smart-study__section-title">
                Needs work ({summary.needsWork.length})
              </h2>
              <div className="smart-study__review-list">
                {summary.needsWork.map((item) => (
                  <GlassCard
                    key={item.studyCard.card.id}
                    padding="md"
                    className="smart-study__review-item smart-study__review-item--weak"
                  >
                    <div className="smart-study__review-meta">
                      <span className="smart-study__review-source">
                        {item.studyCard.sectionName} ·{' '}
                        {item.studyCard.subsectionName}
                      </span>
                      <span className="smart-study__review-score">
                        {item.incorrect} wrong · {item.correct} right
                      </span>
                    </div>
                    <p className="smart-study__review-question">
                      {item.studyCard.card.question}
                    </p>
                    <p className="smart-study__review-answer">
                      {item.studyCard.card.answer}
                    </p>
                  </GlassCard>
                ))}
              </div>
            </section>
          ) : summary.totalAnswers > 0 ? (
            <GlassCard padding="lg" className="smart-study__all-clear">
              <div className="smart-study__all-clear-icon">🎯</div>
              <p>You got every card right this session. Brilliant work!</p>
            </GlassCard>
          ) : (
            <GlassCard padding="lg" className="smart-study__all-clear">
              <p>No cards were graded this session.</p>
            </GlassCard>
          )}

          {summary.mastered.length > 0 && (
            <section className="smart-study__section">
              <h2 className="smart-study__section-title">
                Getting confident ({summary.mastered.length})
              </h2>
              <div className="smart-study__review-list">
                {summary.mastered.slice(0, 8).map((item) => (
                  <GlassCard
                    key={item.studyCard.card.id}
                    padding="md"
                    className="smart-study__review-item smart-study__review-item--good"
                  >
                    <div className="smart-study__review-meta">
                      <span className="smart-study__review-source">
                        {item.studyCard.subsectionName}
                      </span>
                      <span className="smart-study__review-score smart-study__review-score--good">
                        {item.correct} correct
                      </span>
                    </div>
                    <p className="smart-study__review-question">
                      {item.studyCard.card.question}
                    </p>
                  </GlassCard>
                ))}
              </div>
            </section>
          )}

          <div className="smart-study__summary-actions">
            <GlassButton
              variant="primary"
              size="lg"
              onClick={() => {
                setStats(new Map());
                setSummary(null);
                setFinished(false);
                setFlipped(false);
                setCurrent(
                  pickWeightedCard(deck, lifetimeToWeightMap(lifetimeStats))
                );
              }}
            >
              Study Again
            </GlassButton>
            <GlassButton size="lg" onClick={() => navigate('/study/smart')}>
              New Selection
            </GlassButton>
            <GlassButton variant="ghost" onClick={() => navigate('/')}>
              Home
            </GlassButton>
          </div>
        </div>
      </Layout>
    );
  }

  if (!current) return null;

  const currentStats = stats.get(current.card.id);
  const sessionCorrect = [...stats.values()].reduce((a, s) => a + s.correct, 0);
  const sessionIncorrect = [...stats.values()].reduce((a, s) => a + s.incorrect, 0);
  const sessionTotal = sessionCorrect + sessionIncorrect;

  return (
    <Layout>
      <div className="smart-study">
        <div className="smart-study__top animate-fade-in">
          <button className="smart-study__finish" onClick={handleFinish}>
            Finish
          </button>
          <div className="smart-study__session-stats">
            <span className="smart-study__badge smart-study__badge--correct">
              ✓ {sessionCorrect}
            </span>
            <span className="smart-study__badge smart-study__badge--incorrect">
              ✗ {sessionIncorrect}
            </span>
            <span className="smart-study__counter">{sessionTotal} answered</span>
          </div>
        </div>

        {settings.showSectionInfo && (
          <p className="smart-study__source animate-fade-in stagger-1">
            {current.sectionName} · {current.subsectionName}
          </p>
        )}

        {currentStats && (currentStats.incorrect > 0 || currentStats.correct > 0) && (
          <p className="smart-study__card-history animate-fade-in stagger-1">
            This session: {currentStats.correct} correct, {currentStats.incorrect}{' '}
            incorrect
          </p>
        )}

        <div
          className="smart-study__card-area animate-fade-in stagger-2"
          onClick={!flipped ? handleFlip : undefined}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (!flipped && (e.key === ' ' || e.key === 'Enter')) {
              e.preventDefault();
              handleFlip();
            }
          }}
        >
          <GlassCard
            className={`smart-study__card ${flipped ? 'smart-study__card--flipped' : ''}`}
            padding="lg"
            variant="strong"
          >
            <span className="smart-study__card-side-label">
              {flipped ? 'Answer' : 'Question'}
            </span>
            <p
              className="smart-study__card-text"
              key={flipped ? 'answer' : 'question'}
            >
              {flipped ? current.card.answer : current.card.question}
            </p>
            <span className="smart-study__tap-hint">
              {flipped
                ? 'Mark whether you got it right'
                : 'Tap to reveal answer'}
            </span>
          </GlassCard>
        </div>

        {flipped ? (
          <div className="smart-study__grade animate-fade-in stagger-3">
            <GlassButton
              variant="danger"
              size="lg"
              className="smart-study__grade-btn"
              onClick={() => handleAnswer(false)}
            >
              ✗ Incorrect
            </GlassButton>
            <GlassButton
              variant="primary"
              size="lg"
              className="smart-study__grade-btn"
              onClick={() => handleAnswer(true)}
            >
              ✓ Correct
            </GlassButton>
          </div>
        ) : (
          <div className="smart-study__controls animate-fade-in stagger-3">
            <GlassButton variant="primary" size="lg" onClick={handleFlip}>
              Reveal Answer
            </GlassButton>
          </div>
        )}

        <p className="smart-study__shortcuts animate-fade-in stagger-4">
          {flipped
            ? '← or 1 = Incorrect · → or 2 = Correct · Esc = Finish'
            : 'Space to reveal · Esc to finish'}
        </p>
      </div>
    </Layout>
  );
}
