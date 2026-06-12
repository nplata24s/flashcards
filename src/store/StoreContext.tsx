import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { v4 as uuid } from 'uuid';
import { loadData, saveData } from '../storage/persistence';
import type { AppData, Flashcard, Section, Subsection } from '../types';

const emptyData: AppData = { sections: [] };

export type Store = {
  data: AppData;
  ready: boolean;
  totalCards: number;
  addSection: (name: string) => string;
  updateSection: (id: string, name: string) => void;
  deleteSection: (id: string) => void;
  addSubsection: (sectionId: string, name: string) => string;
  updateSubsection: (sectionId: string, subsectionId: string, name: string) => void;
  deleteSubsection: (sectionId: string, subsectionId: string) => void;
  addFlashcard: (
    sectionId: string,
    subsectionId: string,
    question: string,
    answer: string
  ) => string;
  updateFlashcard: (
    sectionId: string,
    subsectionId: string,
    cardId: string,
    question: string,
    answer: string
  ) => void;
  deleteFlashcard: (
    sectionId: string,
    subsectionId: string,
    cardId: string
  ) => void;
  getSection: (id: string) => Section | undefined;
  getSubsection: (
    sectionId: string,
    subsectionId: string
  ) => Subsection | undefined;
};

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(emptyData);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    loadData().then((loaded) => {
      if (cancelled) return;
      setData(loaded);
      setReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    saveData(data);
  }, [data, ready]);

  const addSection = useCallback((name: string) => {
    const section: Section = {
      id: uuid(),
      name: name.trim(),
      subsections: [],
    };
    setData((prev) => ({ sections: [...prev.sections, section] }));
    return section.id;
  }, []);

  const updateSection = useCallback((id: string, name: string) => {
    setData((prev) => ({
      sections: prev.sections.map((s) =>
        s.id === id ? { ...s, name: name.trim() } : s
      ),
    }));
  }, []);

  const deleteSection = useCallback((id: string) => {
    setData((prev) => ({
      sections: prev.sections.filter((s) => s.id !== id),
    }));
  }, []);

  const addSubsection = useCallback((sectionId: string, name: string) => {
    const subsection: Subsection = {
      id: uuid(),
      name: name.trim(),
      flashcards: [],
    };
    setData((prev) => ({
      sections: prev.sections.map((s) =>
        s.id === sectionId
          ? { ...s, subsections: [...s.subsections, subsection] }
          : s
      ),
    }));
    return subsection.id;
  }, []);

  const updateSubsection = useCallback(
    (sectionId: string, subsectionId: string, name: string) => {
      setData((prev) => ({
        sections: prev.sections.map((s) =>
          s.id === sectionId
            ? {
                ...s,
                subsections: s.subsections.map((sub) =>
                  sub.id === subsectionId
                    ? { ...sub, name: name.trim() }
                    : sub
                ),
              }
            : s
        ),
      }));
    },
    []
  );

  const deleteSubsection = useCallback(
    (sectionId: string, subsectionId: string) => {
      setData((prev) => ({
        sections: prev.sections.map((s) =>
          s.id === sectionId
            ? {
                ...s,
                subsections: s.subsections.filter(
                  (sub) => sub.id !== subsectionId
                ),
              }
            : s
        ),
      }));
    },
    []
  );

  const addFlashcard = useCallback(
    (
      sectionId: string,
      subsectionId: string,
      question: string,
      answer: string
    ) => {
      const card: Flashcard = {
        id: uuid(),
        question: question.trim(),
        answer: answer.trim(),
        createdAt: Date.now(),
      };
      setData((prev) => ({
        sections: prev.sections.map((s) =>
          s.id === sectionId
            ? {
                ...s,
                subsections: s.subsections.map((sub) =>
                  sub.id === subsectionId
                    ? { ...sub, flashcards: [...sub.flashcards, card] }
                    : sub
                ),
              }
            : s
        ),
      }));
      return card.id;
    },
    []
  );

  const updateFlashcard = useCallback(
    (
      sectionId: string,
      subsectionId: string,
      cardId: string,
      question: string,
      answer: string
    ) => {
      setData((prev) => ({
        sections: prev.sections.map((s) =>
          s.id === sectionId
            ? {
                ...s,
                subsections: s.subsections.map((sub) =>
                  sub.id === subsectionId
                    ? {
                        ...sub,
                        flashcards: sub.flashcards.map((c) =>
                          c.id === cardId
                            ? {
                                ...c,
                                question: question.trim(),
                                answer: answer.trim(),
                              }
                            : c
                        ),
                      }
                    : sub
                ),
              }
            : s
        ),
      }));
    },
    []
  );

  const deleteFlashcard = useCallback(
    (sectionId: string, subsectionId: string, cardId: string) => {
      setData((prev) => ({
        sections: prev.sections.map((s) =>
          s.id === sectionId
            ? {
                ...s,
                subsections: s.subsections.map((sub) =>
                  sub.id === subsectionId
                    ? {
                        ...sub,
                        flashcards: sub.flashcards.filter(
                          (c) => c.id !== cardId
                        ),
                      }
                    : sub
                ),
              }
            : s
        ),
      }));
    },
    []
  );

  const getSection = useCallback(
    (id: string) => data.sections.find((s) => s.id === id),
    [data.sections]
  );

  const getSubsection = useCallback(
    (sectionId: string, subsectionId: string) => {
      const section = data.sections.find((s) => s.id === sectionId);
      return section?.subsections.find((sub) => sub.id === subsectionId);
    },
    [data.sections]
  );

  const totalCards = useMemo(
    () =>
      data.sections.reduce(
        (acc, s) =>
          acc + s.subsections.reduce((a, sub) => a + sub.flashcards.length, 0),
        0
      ),
    [data.sections]
  );

  const store = useMemo<Store>(
    () => ({
      data,
      ready,
      totalCards,
      addSection,
      updateSection,
      deleteSection,
      addSubsection,
      updateSubsection,
      deleteSubsection,
      addFlashcard,
      updateFlashcard,
      deleteFlashcard,
      getSection,
      getSubsection,
    }),
    [
      data,
      ready,
      totalCards,
      addSection,
      updateSection,
      deleteSection,
      addSubsection,
      updateSubsection,
      deleteSubsection,
      addFlashcard,
      updateFlashcard,
      deleteFlashcard,
      getSection,
      getSubsection,
    ]
  );

  return (
    <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
  );
}

export function useStore(): Store {
  const store = useContext(StoreContext);
  if (!store) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return store;
}
