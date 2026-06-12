import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import type { Store } from '../store/StoreContext';
import { useStudyStats } from '../store/StudyStatsContext';
import { DEFAULT_STUDY_SETTINGS, type StudySettings } from '../types';
import { buildStudyDeck } from '../utils/studyDeck';
import './StudySessionPage.css';

interface StudySessionPageProps {
  store: Store;
}

export function StudySessionPage({ store }: StudySessionPageProps) {
  const navigate = useNavigate();
  const { data } = store;
  const { weakCardIds } = useStudyStats();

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
    () => buildStudyDeck(data, settings, weakCardIds),
    [data, settings, weakCardIds]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [completed, setCompleted] = useState(false);

  const current = deck[currentIndex];
  const progress = deck.length > 0 ? ((currentIndex + 1) / deck.length) * 100 : 0;

  const goNext = useCallback(() => {
    if (currentIndex < deck.length - 1) {
      setCurrentIndex((i) => i + 1);
      setFlipped(false);
    } else {
      setCompleted(true);
    }
  }, [currentIndex, deck.length]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
      setFlipped(false);
    }
  }, [currentIndex]);

  const handleFlip = useCallback(() => {
    setFlipped((f) => {
      const next = !f;
      if (next && settings.autoAdvance) {
        setTimeout(() => goNext(), 2000);
      }
      return next;
    });
  }, [settings.autoAdvance, goNext]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (completed) return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        handleFlip();
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Escape') {
        navigate('/study');
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [completed, handleFlip, goNext, goPrev, navigate]);

  if (deck.length === 0) {
    return (
      <Layout backTo="/study" backLabel="Study Setup">
        <GlassCard padding="lg" className="study-session__empty">
          <p>
            {settings.weakCardsOnly
              ? 'No weak cards in your current selection. Turn off "Weak cards only" or use Smart Study to track mistakes.'
              : 'No cards available with your current selection.'}
          </p>
          <GlassButton onClick={() => navigate('/study')}>
            Back to Setup
          </GlassButton>
        </GlassCard>
      </Layout>
    );
  }

  if (completed) {
    return (
      <Layout>
        <div className="study-session__complete animate-scale-in">
          <GlassCard padding="lg" variant="strong">
            <div className="study-session__complete-icon">✨</div>
            <h1 className="study-session__complete-title">Session Complete</h1>
            <p className="study-session__complete-text">
              You reviewed all {deck.length} card{deck.length !== 1 ? 's' : ''}.
              Great work!
            </p>
            <div className="study-session__complete-actions">
              <GlassButton
                variant="primary"
                size="lg"
                onClick={() => {
                  setCurrentIndex(0);
                  setFlipped(false);
                  setCompleted(false);
                }}
              >
                Study Again
              </GlassButton>
              <GlassButton size="lg" onClick={() => navigate('/study')}>
                New Session
              </GlassButton>
              <GlassButton variant="ghost" onClick={() => navigate('/')}>
                Home
              </GlassButton>
            </div>
          </GlassCard>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="study-session">
        <div className="study-session__top animate-fade-in">
          <button
            className="study-session__exit"
            onClick={() => navigate('/study')}
          >
            ✕ Exit
          </button>
          <div className="study-session__progress-info">
            <span className="study-session__counter">
              {currentIndex + 1} / {deck.length}
            </span>
          </div>
        </div>

        <div className="study-session__progress-bar animate-fade-in stagger-1">
          <div
            className="study-session__progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        {settings.showSectionInfo && current && (
          <p className="study-session__source animate-fade-in stagger-2">
            {current.sectionName} · {current.subsectionName}
          </p>
        )}

        <div
          className="study-session__card-area animate-fade-in stagger-3"
          onClick={handleFlip}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              handleFlip();
            }
          }}
        >
          <GlassCard
            className={`study-session__card ${flipped ? 'study-session__card--flipped' : ''}`}
            padding="lg"
            variant="strong"
          >
            <span className="study-session__card-side-label">
              {flipped ? 'Answer' : 'Question'}
            </span>
            <p
              className="study-session__card-text"
              key={flipped ? 'answer' : 'question'}
            >
              {flipped ? current.card.answer : current.card.question}
            </p>
            <span className="study-session__tap-hint">
              {flipped ? 'Tap to see question' : 'Tap to reveal answer'}
            </span>
          </GlassCard>
        </div>

        <div className="study-session__controls animate-fade-in stagger-4">
          <GlassButton
            variant="secondary"
            onClick={goPrev}
            disabled={currentIndex === 0}
          >
            ← Previous
          </GlassButton>
          <GlassButton variant="primary" onClick={handleFlip}>
            {flipped ? 'Show Question' : 'Reveal Answer'}
          </GlassButton>
          <GlassButton
            variant="secondary"
            onClick={goNext}
            disabled={currentIndex === deck.length - 1 && !flipped}
          >
            Next →
          </GlassButton>
        </div>

        <p className="study-session__shortcuts animate-fade-in stagger-5">
          Space to flip · Arrow keys to navigate · Esc to exit
        </p>
      </div>
    </Layout>
  );
}
