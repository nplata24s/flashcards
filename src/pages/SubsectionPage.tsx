import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { GlassTextarea } from '../components/GlassInput';
import { Modal } from '../components/Modal';
import type { Store } from '../store/StoreContext';
import type { Flashcard } from '../types';
import './SubsectionPage.css';

interface SubsectionPageProps {
  store: Store;
}

export function SubsectionPage({ store }: SubsectionPageProps) {
  const { sectionId, subsectionId } = useParams<{
    sectionId: string;
    subsectionId: string;
  }>();
  const navigate = useNavigate();
  const {
    getSection,
    getSubsection,
    addFlashcard,
    updateFlashcard,
    deleteFlashcard,
  } = store;

  const section = sectionId ? getSection(sectionId) : undefined;
  const subsection =
    sectionId && subsectionId
      ? getSubsection(sectionId, subsectionId)
      : undefined;

  const [showAddCard, setShowAddCard] = useState(false);
  const [editingCard, setEditingCard] = useState<Flashcard | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  if (!section || !subsection || !sectionId || !subsectionId) {
    return (
      <Layout backTo="/">
        <GlassCard padding="lg">
          <p>Subsection not found.</p>
          <GlassButton onClick={() => navigate('/')}>Go Home</GlassButton>
        </GlassCard>
      </Layout>
    );
  }

  const resetForm = () => {
    setQuestion('');
    setAnswer('');
    setShowAddCard(false);
    setEditingCard(null);
  };

  const openEdit = (card: Flashcard) => {
    setEditingCard(card);
    setQuestion(card.question);
    setAnswer(card.answer);
    setShowAddCard(true);
  };

  const handleSave = () => {
    if (!question.trim() || !answer.trim()) return;

    if (editingCard) {
      updateFlashcard(
        sectionId,
        subsectionId,
        editingCard.id,
        question,
        answer
      );
    } else {
      addFlashcard(sectionId, subsectionId, question, answer);
    }
    resetForm();
  };

  return (
    <Layout
      backTo={`/section/${sectionId}`}
      backLabel={section.name}
    >
      <header className="subsection__header animate-fade-in">
        <p className="subsection__breadcrumb">{section.name}</p>
        <h1 className="subsection__title">{subsection.name}</h1>
        <p className="subsection__subtitle">
          {subsection.flashcards.length} flashcard
          {subsection.flashcards.length !== 1 ? 's' : ''}
        </p>
      </header>

      <div className="subsection__actions animate-fade-in stagger-1">
        <GlassButton variant="primary" onClick={() => setShowAddCard(true)}>
          + Add Flashcard
        </GlassButton>
      </div>

      {subsection.flashcards.length === 0 ? (
        <GlassCard
          className="subsection__empty animate-fade-in stagger-2"
          padding="lg"
        >
          <div className="subsection__empty-icon">🃏</div>
          <h2 className="subsection__empty-title">No flashcards yet</h2>
          <p className="subsection__empty-text">
            Add your first question and answer pair to start studying.
          </p>
          <GlassButton variant="primary" onClick={() => setShowAddCard(true)}>
            Add Flashcard
          </GlassButton>
        </GlassCard>
      ) : (
        <div className="subsection__cards">
          {subsection.flashcards.map((card, i) => (
            <GlassCard
              key={card.id}
              className={`subsection__card animate-fade-in stagger-${Math.min(i + 2, 5)}`}
              padding="md"
            >
              <div className="subsection__card-header">
                <span className="subsection__card-number">#{i + 1}</span>
                <div className="subsection__card-actions">
                  <button
                    className="subsection__card-btn"
                    onClick={() => openEdit(card)}
                    aria-label="Edit card"
                  >
                    Edit
                  </button>
                  <button
                    className="subsection__card-btn subsection__card-btn--danger"
                    onClick={() => setDeleteConfirm(card.id)}
                    aria-label="Delete card"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <div className="subsection__card-body">
                <div className="subsection__card-side">
                  <span className="subsection__card-label">Question</span>
                  <p className="subsection__card-text">{card.question}</p>
                </div>
                <div className="subsection__card-divider" />
                <div className="subsection__card-side">
                  <span className="subsection__card-label">Answer</span>
                  <p className="subsection__card-text">{card.answer}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      <Modal
        open={showAddCard}
        onClose={resetForm}
        title={editingCard ? 'Edit Flashcard' : 'New Flashcard'}
      >
        <div className="subsection__form">
          <GlassTextarea
            label="Question"
            placeholder="What do you want to remember?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            autoFocus
          />
          <GlassTextarea
            label="Answer"
            placeholder="The answer you're learning..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
        </div>
        <div className="subsection__modal-actions">
          <GlassButton variant="ghost" onClick={resetForm}>
            Cancel
          </GlassButton>
          <GlassButton
            variant="primary"
            onClick={handleSave}
            disabled={!question.trim() || !answer.trim()}
          >
            {editingCard ? 'Save Changes' : 'Save Flashcard'}
          </GlassButton>
        </div>
      </Modal>

      <Modal
        open={deleteConfirm !== null}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Flashcard"
      >
        <p className="subsection__delete-text">
          This flashcard will be permanently deleted.
        </p>
        <div className="subsection__modal-actions">
          <GlassButton variant="ghost" onClick={() => setDeleteConfirm(null)}>
            Cancel
          </GlassButton>
          <GlassButton
            variant="danger"
            onClick={() => {
              if (deleteConfirm) {
                deleteFlashcard(sectionId, subsectionId, deleteConfirm);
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
