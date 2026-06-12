import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  loadActiveProfile,
  PROFILE_LABELS,
  saveActiveProfile,
  type ProfileId,
} from '../profiles';

export type ProfileStore = {
  profile: ProfileId | null;
  profileLabel: string | null;
  selectProfile: (profile: ProfileId) => void;
  switchProfile: () => void;
};

const ProfileContext = createContext<ProfileStore | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<ProfileId | null>(() =>
    loadActiveProfile()
  );

  const selectProfile = useCallback((id: ProfileId) => {
    saveActiveProfile(id);
    setProfile(id);
  }, []);

  const switchProfile = useCallback(() => {
    setProfile(null);
  }, []);

  const value = useMemo<ProfileStore>(
    () => ({
      profile,
      profileLabel: profile ? PROFILE_LABELS[profile] : null,
      selectProfile,
      switchProfile,
    }),
    [profile, selectProfile, switchProfile]
  );

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

export function useProfile(): ProfileStore {
  const ctx = useContext(ProfileContext);
  if (!ctx) {
    throw new Error('useProfile must be used within ProfileProvider');
  }
  return ctx;
}
