import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { GlassInput } from '../components/GlassInput';
import { Modal } from '../components/Modal';
import type { Store } from '../store/StoreContext';
import './SectionPage.css';

interface SectionPageProps {
  store: Store;
}

export function SectionPage({ store }: SectionPageProps) {
  const { sectionId } = useParams<{ sectionId: string }>();
  const navigate = useNavigate();
  const { getSection, addSubsection, deleteSubsection } = store;

  const section = sectionId ? getSection(sectionId) : undefined;

  const [showAddSubsection, setShowAddSubsection] = useState(false);
  const [newSubsectionName, setNewSubsectionName] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  if (!section) {
    return (
      <Layout backTo="/">
        <GlassCard padding="lg">
          <p>Section not found.</p>
          <GlassButton onClick={() => navigate('/')}>Go Home</GlassButton>
        </GlassCard>
      </Layout>
    );
  }

  const cardCount = section.subsections.reduce(
    (acc, sub) => acc + sub.flashcards.length,
    0
  );

  const handleAddSubsection = () => {
    if (!newSubsectionName.trim() || !sectionId) return;
    const id = addSubsection(sectionId, newSubsectionName);
    setNewSubsectionName('');
    setShowAddSubsection(false);
    navigate(`/section/${sectionId}/subsection/${id}`);
  };

  return (
    <Layout backTo="/" backLabel="All Sections">
      <header className="section__header animate-fade-in">
        <h1 className="section__title">{section.name}</h1>
        <p className="section__subtitle">
          {section.subsections.length} subsection
          {section.subsections.length !== 1 ? 's' : ''} · {cardCount} card
          {cardCount !== 1 ? 's' : ''}
        </p>
      </header>

      <div className="section__actions animate-fade-in stagger-1">
        <GlassButton onClick={() => setShowAddSubsection(true)}>
          + Add Subsection
        </GlassButton>
      </div>

      {section.subsections.length === 0 ? (
        <GlassCard className="section__empty animate-fade-in stagger-2" padding="lg">
          <div className="section__empty-icon">📁</div>
          <h2 className="section__empty-title">No subsections yet</h2>
          <p className="section__empty-text">
            Add a subsection to organise your flashcards within this section.
          </p>
          <GlassButton
            variant="primary"
            onClick={() => setShowAddSubsection(true)}
          >
            Add Subsection
          </GlassButton>
        </GlassCard>
      ) : (
        <div className="section__list">
          {section.subsections.map((sub, i) => (
            <GlassCard
              key={sub.id}
              className={`section__item animate-fade-in stagger-${Math.min(i + 2, 5)}`}
              onClick={() =>
                navigate(`/section/${sectionId}/subsection/${sub.id}`)
              }
              padding="md"
            >
              <div className="section__item-content">
                <div>
                  <h3 className="section__item-name">{sub.name}</h3>
                  <p className="section__item-meta">
                    {sub.flashcards.length} card
                    {sub.flashcards.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <button
                  className="section__delete-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setDeleteConfirm(sub.id);
                  }}
                  aria-label={`Delete ${sub.name}`}
                >
                  ✕
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      <Modal
        open={showAddSubsection}
        onClose={() => {
          setShowAddSubsection(false);
          setNewSubsectionName('');
        }}
        title="New Subsection"
      >
        <GlassInput
          label="Subsection name"
          placeholder="e.g. Chapter 1, Vocabulary, Unit 3..."
          value={newSubsectionName}
          onChange={(e) => setNewSubsectionName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddSubsection()}
          autoFocus
        />
        <div className="section__modal-actions">
          <GlassButton
            variant="ghost"
            onClick={() => {
              setShowAddSubsection(false);
              setNewSubsectionName('');
            }}
          >
            Cancel
          </GlassButton>
          <GlassButton
            variant="primary"
            onClick={handleAddSubsection}
            disabled={!newSubsectionName.trim()}
          >
            Create
          </GlassButton>
        </div>
      </Modal>

      <Modal
        open={deleteConfirm !== null}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Subsection"
      >
        <p className="section__delete-text">
          This will permanently delete this subsection and all its flashcards.
        </p>
        <div className="section__modal-actions">
          <GlassButton variant="ghost" onClick={() => setDeleteConfirm(null)}>
            Cancel
          </GlassButton>
          <GlassButton
            variant="danger"
            onClick={() => {
              if (deleteConfirm && sectionId) {
                deleteSubsection(sectionId, deleteConfirm);
              }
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
