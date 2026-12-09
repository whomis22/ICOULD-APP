import { Redirect } from 'expo-router';

import AppTabs from '@/components/app-tabs';
import { useProfile } from '@/lib/profile';

export default function TabsLayout() {
  const { profile, loaded } = useProfile();
  if (!loaded) return null;
  // First launch (or after logging out): show onboarding screens 01 to 05.
  if (!profile.onboarded) return <Redirect href="/onboarding" />;
  return <AppTabs />;
}
