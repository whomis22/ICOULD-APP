import AsyncStorage from '@react-native-async-storage/async-storage';
import type { WritingStyle } from './types';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

/**
 * The person's profile and onboarding answers. Until accounts exist (Supabase later)
 * this lives only on the phone.
 */
export type Profile = {
  name: string;
  email: string;
  /** Screen 03: which of the four tools they want help with. */
  helpWith: string[];
  /** Screen 04: what they'll mainly use the app for. */
  uses: string[];
  /** When they tapped "Start my free trial" (ISO date). Real billing comes with payments. */
  trialStartedAt: string | null;
  onboarded: boolean;
  /** Screen 14, My writing style. */
  writingStyle?: WritingStyle;
};

export const EMPTY_PROFILE: Profile = {
  name: '',
  email: '',
  helpWith: [],
  uses: [],
  trialStartedAt: null,
  onboarded: false,
};

export const HELP_OPTIONS = [
  { value: 'reply', label: 'Let’s\nreply', icon: 'chatbubble-outline' },
  { value: 'write', label: 'Let’s\nwrite', icon: 'pencil-outline' },
  { value: 'think', label: 'Let’s\nthink', icon: 'bulb-outline' },
  { value: 'learn', label: 'Help me\nlearn', icon: 'school-outline' },
] as const;

export const USE_OPTIONS = [
  'Text messages',
  'Emails and work',
  'Everyday advice',
  'Studying and homework',
  'Ideas and brainstorming',
  'A bit of everything',
] as const;

const STORAGE_KEY = 'icould.profile';

type ProfileContextValue = {
  profile: Profile;
  loaded: boolean;
  update: (patch: Partial<Profile>) => void;
  reset: () => void;
};

const ProfileContext = createContext<ProfileContextValue | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile>(EMPTY_PROFILE);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) setProfile({ ...EMPTY_PROFILE, ...(JSON.parse(raw) as Partial<Profile>) });
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  const value = useMemo<ProfileContextValue>(() => {
    const save = (next: Profile) => {
      setProfile(next);
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
    };
    return {
      profile,
      loaded,
      update: (patch) => save({ ...profile, ...patch }),
      reset: () => save(EMPTY_PROFILE),
    };
  }, [profile, loaded]);

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used inside ProfileProvider');
  return ctx;
}
