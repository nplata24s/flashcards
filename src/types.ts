export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  createdAt: number;
}

export interface Subsection {
  id: string;
  name: string;
  flashcards: Flashcard[];
}

export interface Section {
  id: string;
  name: string;
  subsections: Subsection[];
}

export interface AppData {
  sections: Section[];
}

export interface StudyCard {
  card: Flashcard;
  sectionId: string;
  sectionName: string;
  subsectionId: string;
  subsectionName: string;
}

export interface StudySettings {
  selectedSectionIds: string[];
  selectedSubsectionIds: string[];
  randomize: boolean;
  reverseOrder: boolean;
  autoAdvance: boolean;
  showSectionInfo: boolean;
  weakCardsOnly: boolean;
}

export const DEFAULT_STUDY_SETTINGS: StudySettings = {
  selectedSectionIds: [],
  selectedSubsectionIds: [],
  randomize: false,
  reverseOrder: false,
  autoAdvance: false,
  showSectionInfo: true,
  weakCardsOnly: false,
};
