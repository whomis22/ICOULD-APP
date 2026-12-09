import Constants from 'expo-constants';

import { Card, Label, OptionRow, Screen, Subtitle, Title } from '@/components/ui';
import { useAppTheme, type ThemePreference } from '@/theme/theme-provider';

const APPEARANCE: { value: ThemePreference; title: string }[] = [
  { value: 'light', title: 'Light (lavender)' },
  { value: 'dark', title: 'Dark (black and white)' },
  { value: 'system', title: 'Match my phone' },
];

export default function ProfileScreen() {
  const { preference, setPreference } = useAppTheme();
  return (
    <Screen>
      <Title center>Profile & Settings</Title>
      <Label>Appearance</Label>
      {APPEARANCE.map((a) => (
        <OptionRow key={a.value} title={a.title} selected={preference === a.value} onPress={() => setPreference(a.value)} />
      ))}
      <Label>About</Label>
      <Card>
        <Subtitle>I COULD version {Constants.expoConfig?.version ?? '1.0.0'}</Subtitle>
      </Card>
    </Screen>
  );
}
