import Constants from 'expo-constants';
import { View } from 'react-native';

import { Label, ListRow, Screen, Segmented } from '@/components/ui';
import { useAppTheme, type ThemePreference } from '@/theme/theme-provider';

const THEME_OPTIONS = ['dark', 'light', 'system'] as const satisfies readonly ThemePreference[];

export default function ProfileScreen() {
  const { preference, setPreference } = useAppTheme();
  return (
    <Screen title="Profile" subtitle="Settings and your account.">
      <Label>Appearance</Label>
      <Segmented
        options={THEME_OPTIONS}
        value={preference}
        onChange={setPreference}
        labels={{ dark: 'Dark', light: 'Light', system: 'System' }}
      />

      <Label>About</Label>
      <View style={{ gap: 10 }}>
        <ListRow title="Version" accessory={<VersionText />} />
      </View>
    </Screen>
  );
}

function VersionText() {
  return <Label>{Constants.expoConfig?.version ?? '1.0.0'}</Label>;
}
