import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { GlassInput } from '../components/GlassInput';
import { Modal } from '../components/Modal';
import type { Store } from '../store/StoreContext';
import { useStudyStats } from '../store/StudyStatsContext';
import { useProfile } from '../store/ProfileContext';
import './HomePage.css';

interface HomePageProps {
  store: Store;
}

export function HomePage({ store }: HomePageProps) {
  const navigate = useNavigate();
  const { data, totalCards, addSection, deleteSection } = store;
  const { weakCount } = useStudyStats();
  const { profileLabel, switchProfile } = useProfile();
  const [showAddSection, setShowAddSection] = useState(false);
  const [newSectionName, setNewSectionName] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const handleAddSection = () => {
    if (!newSectionName.trim()) return;
    const id = addSection(newSectionName);
    setNewSectionName('');
    setShowAddSection(false);
    navigate(`/section/${id}`);
  };

  const subsectionCount = data.sections.reduce(
    (acc, s) => acc + s.subsections.length,
    0
  );

  return (
    <Layout>
      <header className="home__header animate-fade-in">
        <div className="home__header-row">
          <h1 className="home__title">Flashcards</h1>
          <button
            type="button"
            className="home__profile-badge"
            onClick={switchProfile}
            title="Switch profile"
          >
            {profileLabel}
          </button>
        </div>
        <p className="home__subtitle">
          {data.sections.length} section{data.sections.length !== 1 ? 's' : ''}{' '}
          · {subsectionCount} subsection{subsectionCount !== 1 ? 's' : ''} ·{' '}
          {totalCards} card{totalCards !== 1 ? 's' : ''}
          {weakCount > 0 && (
            <> · {weakCount} weak card{weakCount !== 1 ? 's' : ''} tracked</>
          )}
        </p>
      </header>

      <div className="home__actions animate-fade-in stagger-1">
        <GlassButton
          variant="primary"
          size="lg"
          onClick={() => navigate('/study')}
          disabled={totalCards === 0}
        >
          Study
        </GlassButton>
        <GlassButton
          size="lg"
          onClick={() => navigate('/study/smart')}
          disabled={totalCards === 0}
        >
          Smart Study
        </GlassButton>
        <GlassButton size="lg" onClick={() => setShowAddSection(true)}>
          + Add Section
        </GlassButton>
      </div>

      {data.sections.length === 0 ? (
        <GlassCard className="home__empty animate-fade-in stagger-2" padding="lg">
          <div className="home__empty-icon">📚</div>
          <h2 className="home__empty-title">No sections yet</h2>
          <p className="home__empty-text">
            Create your first section to start building flashcards. Add
            subsections and cards within each section.
          </p>
          <GlassButton variant="primary" onClick={() => setShowAddSection(true)}>
            Create Section
          </GlassButton>
        </GlassCard>
      ) : (
        <div className="home__sections">
          {data.sections.map((section, i) => {
            const cardCount = section.subsections.reduce(
              (acc, sub) => acc + sub.flashcards.length,
              0
            );
            return (
              <GlassCard
                key={section.id}
                className={`home__section-card animate-fade-in stagger-${Math.min(i + 2, 5)}`}
                onClick={() => navigate(`/section/${section.id}`)}
                padding="md"
              >
                <div className="home__section-content">
                  <div>
                    <h3 className="home__section-name">{section.name}</h3>
                    <p className="home__section-meta">
                      {section.subsections.length} subsection
                      {section.subsections.length !== 1 ? 's' : ''} ·{' '}
                      {cardCount} card{cardCount !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <button
                    className="home__delete-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDeleteConfirm(section.id);
                    }}
                    aria-label={`Delete ${section.name}`}
                  >
                    ✕
                  </button>
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}

      <Modal
        open={showAddSection}
        onClose={() => {
          setShowAddSection(false);
          setNewSectionName('');
        }}
        title="New Section"
      >
        <GlassInput
          label="Section name"
          placeholder="e.g. Biology, Spanish, History..."
          value={newSectionName}
          onChange={(e) => setNewSectionName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddSection()}
          autoFocus
        />
        <div className="home__modal-actions">
          <GlassButton
            variant="ghost"
            onClick={() => {
              setShowAddSection(false);
              setNewSectionName('');
            }}
          >
            Cancel
          </GlassButton>
          <GlassButton
            variant="primary"
            onClick={handleAddSection}
            disabled={!newSectionName.trim()}
          >
            Create
          </GlassButton>
        </div>
      </Modal>

      <Modal
        open={deleteConfirm !== null}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Section"
      >
        <p className="home__delete-text">
          This will permanently delete this section and all its subsections and
          flashcards.
        </p>
        <div className="home__modal-actions">
          <GlassButton variant="ghost" onClick={() => setDeleteConfirm(null)}>
            Cancel
          </GlassButton>
          <GlassButton
            variant="danger"
            onClick={() => {
              if (deleteConfirm) deleteSection(deleteConfirm);
              setDeleteConfirm(null);
            }}
          >
            Delete
          </GlassButton>
        </div>
      </Modal>
    </Layout>
  );
}
