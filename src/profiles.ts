export const PROFILES = ['oli', 'nick'] as const;
export type ProfileId = (typeof PROFILES)[number];

export const PROFILE_LABELS: Record<ProfileId, string> = {
  oli: 'Oli',
  nick: 'Nick',
};

const STORAGE_KEY = 'flashcards-active-profile';

export function loadActiveProfile(): ProfileId | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === 'oli' || raw === 'nick') return raw;
    return null;
  } catch {
    return null;
  }
}

export function saveActiveProfile(profile: ProfileId): void {
  try {
    localStorage.setItem(STORAGE_KEY, profile);
  } catch {
    /* storage unavailable */
  }
}

export function clearActiveProfile(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage unavailable */
  }
}

export function isProfileId(value: string): value is ProfileId {
  return value === 'oli' || value === 'nick';
}
