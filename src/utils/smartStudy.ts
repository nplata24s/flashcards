import type { StudyCard } from '../types';

export interface CardSessionStats {
  correct: number;
  incorrect: number;
}

export type SessionStatsMap = Map<string, CardSessionStats>;

export function getWeightingStats(
  session: SessionStatsMap,
  lifetime: Record<string, CardSessionStats>
): SessionStatsMap {
  const combined = new Map<string, CardSessionStats>();

  for (const [id, s] of Object.entries(lifetime)) {
    combined.set(id, { correct: s.correct, incorrect: s.incorrect });
  }
  for (const [id, s] of session) {
    const existing = combined.get(id) ?? { correct: 0, incorrect: 0 };
    combined.set(id, {
      correct: existing.correct + s.correct,
      incorrect: existing.incorrect + s.incorrect,
    });
  }

  return combined;
}

const BASE_WEIGHT = 1;
const INCORRECT_BOOST = 3;
const CORRECT_PENALTY = 0.75;
const MIN_WEIGHT = 0.2;

export function getCardWeight(
  cardId: string,
  stats: SessionStatsMap
): number {
  const s = stats.get(cardId) ?? { correct: 0, incorrect: 0 };
  const weight = BASE_WEIGHT + s.incorrect * INCORRECT_BOOST - s.correct * CORRECT_PENALTY;
  return Math.max(MIN_WEIGHT, weight);
}

export function pickWeightedCard(
  deck: StudyCard[],
  stats: SessionStatsMap,
  lastCardId?: string
): StudyCard {
  if (deck.length === 0) {
    throw new Error('Cannot pick from empty deck');
  }
  if (deck.length === 1) {
    return deck[0];
  }

  const weights = deck.map((c) => {
    let w = getCardWeight(c.card.id, stats);
    if (c.card.id === lastCardId) {
      w *= 0.15;
    }
    return w;
  });

  const total = weights.reduce((a, b) => a + b, 0);
  let roll = Math.random() * total;

  for (let i = 0; i < deck.length; i++) {
    roll -= weights[i];
    if (roll <= 0) {
      return deck[i];
    }
  }

  return deck[deck.length - 1];
}

export function recordAnswer(
  stats: SessionStatsMap,
  cardId: string,
  correct: boolean
): SessionStatsMap {
  const next = new Map(stats);
  const current = next.get(cardId) ?? { correct: 0, incorrect: 0 };
  next.set(cardId, {
    correct: current.correct + (correct ? 1 : 0),
    incorrect: current.incorrect + (correct ? 0 : 1),
  });
  return next;
}

export interface CardReviewSummary {
  studyCard: StudyCard;
  correct: number;
  incorrect: number;
  total: number;
  accuracy: number;
}

export interface SmartStudySummary {
  totalAnswers: number;
  correctAnswers: number;
  incorrectAnswers: number;
  uniqueCardsSeen: number;
  deckSize: number;
  needsWork: CardReviewSummary[];
  mastered: CardReviewSummary[];
}

export function buildSmartStudySummary(
  deck: StudyCard[],
  stats: SessionStatsMap
): SmartStudySummary {
  const summaries: CardReviewSummary[] = [];

  for (const [cardId, s] of stats) {
    const studyCard = deck.find((c) => c.card.id === cardId);
    if (!studyCard) continue;
    const total = s.correct + s.incorrect;
    summaries.push({
      studyCard,
      correct: s.correct,
      incorrect: s.incorrect,
      total,
      accuracy: total > 0 ? s.correct / total : 0,
    });
  }

  const needsWork = summaries
    .filter((s) => s.incorrect > 0)
    .sort(
      (a, b) =>
        b.incorrect - a.incorrect ||
        a.accuracy - b.accuracy ||
        b.total - a.total
    );

  const mastered = summaries
    .filter((s) => s.incorrect === 0 && s.correct > 0)
    .sort((a, b) => b.correct - a.correct);

  const correctAnswers = summaries.reduce((a, s) => a + s.correct, 0);
  const incorrectAnswers = summaries.reduce((a, s) => a + s.incorrect, 0);

  return {
    totalAnswers: correctAnswers + incorrectAnswers,
    correctAnswers,
    incorrectAnswers,
    uniqueCardsSeen: summaries.length,
    deckSize: deck.length,
    needsWork,
    mastered,
  };
}
