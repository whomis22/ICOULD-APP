import { router } from 'expo-router';
import { Text, View } from 'react-native';

import { SettingsRow } from '@/components/settings-row';
import { Screen, Subtitle, Title } from '@/components/ui';
import { Type } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useProfile } from '@/lib/profile';
import { trialDaysLeft } from '@/lib/trial';
import { useAppTheme } from '@/theme/theme-provider';

const APPEARANCE_LABEL = { light: 'Light (lavender)', dark: 'Dark (black and white)', system: 'Match my phone' } as const;

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase() || '♡';
}

/** 20 Profile & Settings. */
export default function ProfileScreen() {
  const c = useTheme();
  const { preference } = useAppTheme();
  const { profile, reset } = useProfile();
  const left = trialDaysLeft(profile.trialStartedAt);
  const subscription = left === null ? 'Not started' : left > 0 ? `Free trial · ${left} ${left === 1 ? 'day' : 'days'} left` : 'Free trial ended';

  return (
    <Screen>
      <View style={{ alignItems: 'center', gap: 4, marginBottom: 4 }}>
        <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: c.accentSoft, alignItems: 'center', justifyContent: 'center', marginBottom: 6 }}>
          <Text style={[Type.title, { color: c.onAccentSoft }]}>{initials(profile.name)}</Text>
        </View>
        <Title center>{profile.name || 'Profile & Settings'}</Title>
        {!!profile.email && <Subtitle center>{profile.email}</Subtitle>}
      </View>
      <SettingsRow icon="ribbon-outline" title="Subscription" detail={subscription} onPress={() => router.push('/settings/subscription')} />
      <SettingsRow
        icon="pencil-outline"
        title="Writing preferences"
        detail={profile.writingStyle}
        onPress={() => router.push('/settings/writing-style')}
      />
      <SettingsRow icon="contrast-outline" title="Appearance" detail={APPEARANCE_LABEL[preference]} onPress={() => router.push('/settings/appearance')} />
      <SettingsRow icon="shield-checkmark-outline" title="Privacy & data" onPress={() => router.push('/settings/privacy')} />
      <SettingsRow icon="help-circle-outline" title="Help & support" onPress={() => router.push('/settings/help')} />
      <SettingsRow icon="log-out-outline" title="Log out" onPress={reset} />
    </Screen>
  );
}
