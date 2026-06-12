import type { AppData, StudyCard, StudySettings } from '../types';

function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function collectCards(
  data: AppData,
  settings: Pick<StudySettings, 'selectedSectionIds' | 'selectedSubsectionIds'>
): StudyCard[] {
  const cards: StudyCard[] = [];

  for (const section of data.sections) {
    if (
      settings.selectedSectionIds.length > 0 &&
      !settings.selectedSectionIds.includes(section.id)
    ) {
      continue;
    }

    for (const subsection of section.subsections) {
      if (
        settings.selectedSubsectionIds.length > 0 &&
        !settings.selectedSubsectionIds.includes(subsection.id)
      ) {
        continue;
      }

      for (const card of subsection.flashcards) {
        cards.push({
          card,
          sectionId: section.id,
          sectionName: section.name,
          subsectionId: subsection.id,
          subsectionName: subsection.name,
        });
      }
    }
  }

  return cards;
}

export function buildStudyDeck(
  data: AppData,
  settings: StudySettings,
  weakCardIds?: Set<string>
): StudyCard[] {
  let deck = collectCards(data, settings);

  if (settings.weakCardsOnly && weakCardIds) {
    deck = deck.filter((c) => weakCardIds.has(c.card.id));
  }

  if (settings.reverseOrder) {
    deck = [...deck].reverse();
  }
  if (settings.randomize) {
    deck = shuffle(deck);
  }

  return deck;
}

export function countAvailableCards(
  data: AppData,
  settings: Pick<
    StudySettings,
    'selectedSectionIds' | 'selectedSubsectionIds' | 'weakCardsOnly'
  >,
  weakCardIds?: Set<string>
): number {
  return buildStudyDeck(
    data,
    {
      ...settings,
      randomize: false,
      reverseOrder: false,
      autoAdvance: false,
      showSectionInfo: false,
      weakCardsOnly: settings.weakCardsOnly ?? false,
    },
    weakCardIds
  ).length;
}
