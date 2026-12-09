import { router } from 'expo-router';
import { View } from 'react-native';

import { Button, Screen, Subtitle, Title } from '@/components/ui';
import { Wordmark } from '@/components/wordmark';
import { useProfile } from '@/lib/profile';

/** 02 Welcome. */
export default function WelcomeScreen() {
  const { profile } = useProfile();
  const first = profile.name.split(' ')[0];
  return (
    <Screen center footer={<Button title="Let’s get started" icon="arrow-forward" onPress={() => router.push('/onboarding/help')} />}>
      <View style={{ alignItems: 'center', gap: 12 }}>
        <Wordmark sparkle size={34} />
        <Title center style={{ marginTop: 24 }}>
          {first ? `Welcome to I COULD, ${first}.` : 'Welcome to I COULD.'}
        </Title>
        <Subtitle center>An easier way to find the right words, organise your thoughts and get things done.</Subtitle>
      </View>
    </Screen>
  );
}
