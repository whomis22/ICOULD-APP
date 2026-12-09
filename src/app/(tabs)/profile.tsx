import Constants from 'expo-constants';
import { View } from 'react-native';

import { Body, Card, Label, OptionRow, Screen, Subtitle, Title } from '@/components/ui';
import { useProfile } from '@/lib/profile';
import { useAppTheme, type ThemePreference } from '@/theme/theme-provider';

const APPEARANCE: { value: ThemePreference; title: string }[] = [
  { value: 'light', title: 'Light (lavender)' },
  { value: 'dark', title: 'Dark (black and white)' },
  { value: 'system', title: 'Match my phone' },
];

export default function ProfileScreen() {
  const { preference, setPreference } = useAppTheme();
  const { profile, reset } = useProfile();
  const trialEnds = profile.trialStartedAt ? new Date(Date.parse(profile.trialStartedAt) + 3 * 86400000) : null;
  return (
    <Screen>
      <Title center>Profile & Settings</Title>
      {profile.name ? (
        <View style={{ alignItems: 'center', gap: 2 }}>
          <Body style={{ fontWeight: '600' }}>{profile.name}</Body>
          <Subtitle center>{profile.email}</Subtitle>
        </View>
      ) : null}
      {trialEnds && (
        <>
          <Label>Subscription</Label>
          <Card>
            <Body>Free trial until {trialEnds.toLocaleDateString()}, then $3.99/month.</Body>
          </Card>
        </>
      )}
      <Label>Appearance</Label>
      {APPEARANCE.map((a) => (
        <OptionRow key={a.value} title={a.title} selected={preference === a.value} onPress={() => setPreference(a.value)} />
      ))}
      <Label>About</Label>
      <Card>
        <Subtitle>I COULD version {Constants.expoConfig?.version ?? '1.0.0'}</Subtitle>
      </Card>
      <OptionRow icon="log-out-outline" title="Log out" showRadio={false} onPress={reset} />
    </Screen>
  );
}
