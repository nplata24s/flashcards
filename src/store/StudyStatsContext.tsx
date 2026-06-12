import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  getWeakCardIds,
  isWeakCard,
  loadStudyStats,
  mergeSessionIntoLifetime,
  recordLifetimeAnswer,
  saveStudyStats,
  type CardLifetimeStats,
  type StudyStatsData,
} from '../storage/studyStats';
import { useProfile } from './ProfileContext';
import type { SessionStatsMap } from '../utils/smartStudy';

export type StudyStatsStore = {
  stats: StudyStatsData;
  weakCardIds: Set<string>;
  weakCount: number;
  recordAnswer: (cardId: string, correct: boolean) => void;
  mergeSession: (session: SessionStatsMap) => void;
  getCardStats: (cardId: string) => CardLifetimeStats | undefined;
  isCardWeak: (cardId: string) => boolean;
};

const StudyStatsContext = createContext<StudyStatsStore | null>(null);

export function StudyStatsProvider({ children }: { children: ReactNode }) {
  const { profile } = useProfile();
  const [stats, setStats] = useState<StudyStatsData>({ cards: {} });

  useEffect(() => {
    if (!profile) {
      setStats({ cards: {} });
      return;
    }
    setStats(loadStudyStats(profile));
  }, [profile]);

  const recordAnswer = useCallback(
    (cardId: string, correct: boolean) => {
      if (!profile) return;
      setStats((prev) => {
        const next = recordLifetimeAnswer(prev, cardId, correct);
        saveStudyStats(profile, next);
        return next;
      });
    },
    [profile]
  );

  const mergeSession = useCallback(
    (session: SessionStatsMap) => {
      if (!profile) return;
      setStats((prev) => {
        const next = mergeSessionIntoLifetime(prev, session);
        saveStudyStats(profile, next);
        return next;
      });
    },
    [profile]
  );

  const weakCardIds = useMemo(() => getWeakCardIds(stats), [stats]);

  const value = useMemo<StudyStatsStore>(
    () => ({
      stats,
      weakCardIds,
      weakCount: weakCardIds.size,
      recordAnswer,
      mergeSession,
      getCardStats: (cardId) => stats.cards[cardId],
      isCardWeak: (cardId) => {
        const s = stats.cards[cardId];
        return s ? isWeakCard(s) : false;
      },
    }),
    [stats, weakCardIds, recordAnswer, mergeSession]
  );

  return (
    <StudyStatsContext.Provider value={value}>
      {children}
    </StudyStatsContext.Provider>
  );
}

export function useStudyStats(): StudyStatsStore {
  const ctx = useContext(StudyStatsContext);
  if (!ctx) {
    throw new Error('useStudyStats must be used within StudyStatsProvider');
  }
  return ctx;
}
