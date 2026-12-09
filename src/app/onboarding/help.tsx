import { router } from 'expo-router';
import { View } from 'react-native';

import { Button, Screen, Subtitle, Tile, Title, type IconName } from '@/components/ui';
import { HELP_OPTIONS, useProfile } from '@/lib/profile';

/** 03 What can I help with? Pick one or more. */
export default function HelpWithScreen() {
  const { profile, update } = useProfile();
  const toggle = (v: string) =>
    update({ helpWith: profile.helpWith.includes(v) ? profile.helpWith.filter((x) => x !== v) : [...profile.helpWith, v] });
  const tile = (o: (typeof HELP_OPTIONS)[number]) => (
    <Tile key={o.value} icon={o.icon as IconName} label={o.label} selected={profile.helpWith.includes(o.value)} onPress={() => toggle(o.value)} />
  );
  return (
    <Screen
      inStack
      footer={
        <Button title="Continue" icon="arrow-forward" disabled={profile.helpWith.length === 0} onPress={() => router.push('/onboarding/personalise')} />
      }>
      <Title center>What can I help with?</Title>
      <Subtitle center>Pick as many as you like.</Subtitle>
      <View style={{ flexDirection: 'row', gap: 12 }}>{HELP_OPTIONS.slice(0, 2).map(tile)}</View>
      <View style={{ flexDirection: 'row', gap: 12 }}>{HELP_OPTIONS.slice(2).map(tile)}</View>
    </Screen>
  );
}
