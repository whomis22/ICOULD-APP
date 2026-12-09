import { router } from 'expo-router';

import { Button, OptionRow, Screen, TextButton, Title } from '@/components/ui';
import { USE_OPTIONS, useProfile } from '@/lib/profile';

/** 04 Personalise: what will you mainly use I COULD for? */
export default function PersonaliseScreen() {
  const { profile, update } = useProfile();
  const toggle = (v: string) => update({ uses: profile.uses.includes(v) ? profile.uses.filter((x) => x !== v) : [...profile.uses, v] });
  const next = () => router.push('/onboarding/subscription');
  return (
    <Screen
      inStack
      footer={
        <>
          <Button title="Finish setup" icon="arrow-forward" disabled={profile.uses.length === 0} onPress={next} />
          <TextButton title="Skip" onPress={next} />
        </>
      }>
      <Title center>What would you mainly use I COULD for?</Title>
      {USE_OPTIONS.map((u) => (
        <OptionRow key={u} title={u} multi selected={profile.uses.includes(u)} onPress={() => toggle(u)} />
      ))}
    </Screen>
  );
}
