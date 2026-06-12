import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { Checkbox, Toggle } from '../components/Toggle';
import type { Store } from '../store/StoreContext';
import { useStudyStats } from '../store/StudyStatsContext';
import { DEFAULT_STUDY_SETTINGS, type StudySettings } from '../types';
import { countAvailableCards } from '../utils/studyDeck';
import './StudySetupPage.css';

interface StudySetupPageProps {
  store: Store;
}

export function StudySetupPage({ store }: StudySetupPageProps) {
  const navigate = useNavigate();
  const { data } = store;
  const { weakCardIds, weakCount } = useStudyStats();

  const [settings, setSettings] = useState<StudySettings>(() => ({
    ...DEFAULT_STUDY_SETTINGS,
    selectedSectionIds: data.sections.map((s) => s.id),
    selectedSubsectionIds: data.sections.flatMap((s) =>
      s.subsections.map((sub) => sub.id)
    ),
  }));

  const cardCount = useMemo(
    () => countAvailableCards(data, settings, weakCardIds),
    [data, settings, weakCardIds]
  );

  const weakInSelection = useMemo(
    () =>
      countAvailableCards(
        data,
        { ...settings, weakCardsOnly: true },
        weakCardIds
      ),
    [data, settings, weakCardIds]
  );

  const allSectionsSelected =
    settings.selectedSectionIds.length === data.sections.length;

  const toggleSection = (sectionId: string, checked: boolean) => {
    const section = data.sections.find((s) => s.id === sectionId);
    if (!section) return;

    setSettings((prev) => {
      const sectionIds = checked
        ? [...prev.selectedSectionIds, sectionId]
        : prev.selectedSectionIds.filter((id) => id !== sectionId);

      const subsectionIds = checked
        ? [
            ...prev.selectedSubsectionIds,
            ...section.subsections
              .map((sub) => sub.id)
              .filter((id) => !prev.selectedSubsectionIds.includes(id)),
          ]
        : prev.selectedSubsectionIds.filter(
            (id) => !section.subsections.some((sub) => sub.id === id)
          );

      return {
        ...prev,
        selectedSectionIds: sectionIds,
        selectedSubsectionIds: subsectionIds,
      };
    });
  };

  const toggleSubsection = (subsectionId: string, checked: boolean) => {
    setSettings((prev) => ({
      ...prev,
      selectedSubsectionIds: checked
        ? [...prev.selectedSubsectionIds, subsectionId]
        : prev.selectedSubsectionIds.filter((id) => id !== subsectionId),
    }));
  };

  const toggleAllSections = (checked: boolean) => {
    if (checked) {
      setSettings((prev) => ({
        ...prev,
        selectedSectionIds: data.sections.map((s) => s.id),
        selectedSubsectionIds: data.sections.flatMap((s) =>
          s.subsections.map((sub) => sub.id)
        ),
      }));
    } else {
      setSettings((prev) => ({
        ...prev,
        selectedSectionIds: [],
        selectedSubsectionIds: [],
      }));
    }
  };

  const startStudy = () => {
    sessionStorage.setItem('study-settings', JSON.stringify(settings));
    navigate('/study/session');
  };

  return (
    <Layout backTo="/" backLabel="Home">
      <header className="study-setup__header animate-fade-in">
        <h1 className="study-setup__title">Study Setup</h1>
        <p className="study-setup__subtitle">
          Choose what to study and customise your session
        </p>
      </header>

      <GlassCard className="study-setup__count animate-fade-in stagger-1" padding="md">
        <div className="study-setup__count-inner">
          <span className="study-setup__count-number">{cardCount}</span>
          <span className="study-setup__count-label">
            card{cardCount !== 1 ? 's' : ''} selected
          </span>
        </div>
      </GlassCard>

      <section className="study-setup__section animate-fade-in stagger-2">
        <h2 className="study-setup__section-title">Content</h2>
        <GlassCard padding="md">
          <Checkbox
            checked={allSectionsSelected}
            onChange={toggleAllSections}
            label="Select all"
            description="Include every section and subsection"
          />
          <div className="study-setup__divider" />
          {data.sections.map((section) => {
            const sectionChecked = settings.selectedSectionIds.includes(
              section.id
            );
            const sectionCardCount = section.subsections.reduce(
              (acc, sub) => acc + sub.flashcards.length,
              0
            );

            return (
              <div key={section.id} className="study-setup__group">
                <Checkbox
                  checked={sectionChecked}
                  onChange={(checked) => toggleSection(section.id, checked)}
                  label={section.name}
                  description={`${sectionCardCount} card${sectionCardCount !== 1 ? 's' : ''}`}
                />
                {section.subsections.map((sub) => (
                  <Checkbox
                    key={sub.id}
                    checked={settings.selectedSubsectionIds.includes(sub.id)}
                    onChange={(checked) => toggleSubsection(sub.id, checked)}
                    label={sub.name}
                    description={`${sub.flashcards.length} card${sub.flashcards.length !== 1 ? 's' : ''}`}
                    indent
                  />
                ))}
              </div>
            );
          })}
        </GlassCard>
      </section>

      <section className="study-setup__section animate-fade-in stagger-3">
        <h2 className="study-setup__section-title">Options</h2>
        <GlassCard padding="md">
          <Toggle
            checked={settings.weakCardsOnly}
            onChange={(v) => setSettings((p) => ({ ...p, weakCardsOnly: v }))}
            label="Weak cards only"
            description={
              weakCount === 0
                ? 'Use Smart Study first to track cards you get wrong'
                : `${weakInSelection} weak card${weakInSelection !== 1 ? 's' : ''} in selection (${weakCount} tracked overall)`
            }
            disabled={weakInSelection === 0}
          />
          <div className="study-setup__divider" />
          <Toggle
            checked={settings.randomize}
            onChange={(v) => setSettings((p) => ({ ...p, randomize: v }))}
            label="Randomise order"
            description="Shuffle cards instead of sequential order"
          />
          <div className="study-setup__divider" />
          <Toggle
            checked={settings.reverseOrder}
            onChange={(v) => setSettings((p) => ({ ...p, reverseOrder: v }))}
            label="Reverse order"
            description="Study cards from last to first"
          />
          <div className="study-setup__divider" />
          <Toggle
            checked={settings.showSectionInfo}
            onChange={(v) =>
              setSettings((p) => ({ ...p, showSectionInfo: v }))
            }
            label="Show source info"
            description="Display section and subsection on each card"
          />
          <div className="study-setup__divider" />
          <Toggle
            checked={settings.autoAdvance}
            onChange={(v) => setSettings((p) => ({ ...p, autoAdvance: v }))}
            label="Auto-advance"
            description="Move to next card automatically after revealing the answer"
          />
        </GlassCard>
      </section>

      <div className="study-setup__actions animate-fade-in stagger-4">
        <GlassButton variant="ghost" onClick={() => navigate('/')}>
          Cancel
        </GlassButton>
        <GlassButton
          variant="primary"
          size="lg"
          onClick={startStudy}
          disabled={cardCount === 0}
        >
          Start Studying ({cardCount})
        </GlassButton>
      </div>
    </Layout>
  );
}
