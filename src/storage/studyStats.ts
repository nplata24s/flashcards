import type { CardSessionStats } from '../utils/smartStudy';

export interface CardLifetimeStats {
  correct: number;
  incorrect: number;
}

export interface StudyStatsData {
  cards: Record<string, CardLifetimeStats>;
}

const STORAGE_KEY = 'flashcards-study-stats';

const emptyStats: StudyStatsData = { cards: {} };

export function loadStudyStats(): StudyStatsData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyStats;
    const parsed = JSON.parse(raw) as StudyStatsData;
    if (!parsed?.cards || typeof parsed.cards !== 'object') return emptyStats;
    return parsed;
  } catch {
    return emptyStats;
  }
}

export function saveStudyStats(data: StudyStatsData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* storage unavailable */
  }
}

/** A card is weak when mistakes meet or exceed correct answers (and it has at least one miss). */
export function isWeakCard(stats: CardLifetimeStats): boolean {
  return stats.incorrect > 0 && stats.incorrect >= stats.correct;
}

export function getWeakCardIds(data: StudyStatsData): Set<string> {
  return new Set(
    Object.entries(data.cards)
      .filter(([, stats]) => isWeakCard(stats))
      .map(([id]) => id)
  );
}

export function recordLifetimeAnswer(
  data: StudyStatsData,
  cardId: string,
  correct: boolean
): StudyStatsData {
  const current = data.cards[cardId] ?? { correct: 0, incorrect: 0 };
  return {
    cards: {
      ...data.cards,
      [cardId]: {
        correct: current.correct + (correct ? 1 : 0),
        incorrect: current.incorrect + (correct ? 0 : 1),
      },
    },
  };
}

export function mergeSessionIntoLifetime(
  data: StudyStatsData,
  session: Map<string, CardSessionStats>
): StudyStatsData {
  let next = data;
  for (const [cardId, sessionStats] of session) {
    for (let i = 0; i < sessionStats.correct; i++) {
      next = recordLifetimeAnswer(next, cardId, true);
    }
    for (let i = 0; i < sessionStats.incorrect; i++) {
      next = recordLifetimeAnswer(next, cardId, false);
    }
  }
  return next;
}

export function countWeakCardsInDeck(
  deckCardIds: string[],
  stats: StudyStatsData
): number {
  const weak = getWeakCardIds(stats);
  return deckCardIds.filter((id) => weak.has(id)).length;
}
