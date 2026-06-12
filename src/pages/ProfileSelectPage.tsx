import { Layout } from '../components/Layout';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { PROFILES, PROFILE_LABELS, type ProfileId } from '../profiles';
import { useProfile } from '../store/ProfileContext';
import './ProfileSelectPage.css';

export function ProfileSelectPage() {
  const { selectProfile } = useProfile();

  return (
    <Layout>
      <div className="profile-select animate-fade-in">
        <header className="profile-select__header">
          <h1 className="profile-select__title">Flashcards</h1>
          <p className="profile-select__subtitle">Who is studying today?</p>
        </header>

        <GlassCard padding="lg" variant="strong" className="profile-select__card">
          <label className="profile-select__label" htmlFor="profile-oli">
            Name
          </label>
          <div className="profile-select__options">
            {PROFILES.map((id: ProfileId) => (
              <GlassButton
                key={id}
                id={`profile-${id}`}
                variant="secondary"
                size="lg"
                className="profile-select__option"
                onClick={() => selectProfile(id)}
              >
                {PROFILE_LABELS[id]}
              </GlassButton>
            ))}
          </div>
          <p className="profile-select__hint">
            Each profile keeps its own Smart Study progress and weak cards.
            Flashcard content is shared.
          </p>
        </GlassCard>
      </div>
    </Layout>
  );
}
