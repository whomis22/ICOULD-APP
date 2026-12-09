import { OptionRow, Screen, Subtitle, Title } from '@/components/ui';
import { useAppTheme, type ThemePreference } from '@/theme/theme-provider';

const OPTIONS: { value: ThemePreference; title: string }[] = [
  { value: 'light', title: 'Light (lavender)' },
  { value: 'dark', title: 'Dark (black and white)' },
  { value: 'system', title: 'Match my phone' },
];

export default function AppearanceScreen() {
  const { preference, setPreference } = useAppTheme();
  return (
    <Screen inStack>
      <Title center>Appearance</Title>
      <Subtitle center>Changes straight away.</Subtitle>
      {OPTIONS.map((a) => (
        <OptionRow key={a.value} title={a.title} selected={preference === a.value} onPress={() => setPreference(a.value)} />
      ))}
    </Screen>
  );
}
