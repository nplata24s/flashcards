import type { CardSessionStats } from '../utils/smartStudy';
import type { ProfileId } from '../profiles';

export interface CardLifetimeStats {
  correct: number;
  incorrect: number;
}

export interface StudyStatsData {
  cards: Record<string, CardLifetimeStats>;
}

const LEGACY_KEY = 'flashcards-study-stats';

function storageKey(profile: ProfileId): string {
  return `flashcards-study-stats-${profile}`;
}

const emptyStats: StudyStatsData = { cards: {} };

function parseStats(raw: string): StudyStatsData {
  const parsed = JSON.parse(raw) as StudyStatsData;
  if (!parsed?.cards || typeof parsed.cards !== 'object') return emptyStats;
  return parsed;
}

/** Move old single-user stats into nick's profile once. */
function migrateLegacyStats(profile: ProfileId): StudyStatsData | null {
  if (profile !== 'nick') return null;
  try {
    const raw = localStorage.getItem(LEGACY_KEY);
    if (!raw) return null;
    const parsed = parseStats(raw);
    localStorage.removeItem(LEGACY_KEY);
    return parsed;
  } catch {
    return null;
  }
}

export function loadStudyStats(profile: ProfileId): StudyStatsData {
  try {
    const raw = localStorage.getItem(storageKey(profile));
    if (raw) return parseStats(raw);
  } catch {
    /* fall through */
  }

  const migrated = migrateLegacyStats(profile);
  if (migrated) {
    saveStudyStats(profile, migrated);
    return migrated;
  }

  return emptyStats;
}

export function saveStudyStats(profile: ProfileId, data: StudyStatsData): void {
  try {
    localStorage.setItem(storageKey(profile), JSON.stringify(data));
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
