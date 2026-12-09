import { router } from 'expo-router';
import { Text, View } from 'react-native';

import { Button, Icon, Screen, Subtitle, Title } from '@/components/ui';
import { Sparkle, Wordmark } from '@/components/wordmark';
import { Type } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useProfile } from '@/lib/profile';
import { PRICE, TRIAL_DAYS } from '@/lib/trial';


const PERKS = [`${TRIAL_DAYS} days free`, 'Full access to all features', `${PRICE}/month afterwards`, 'Cancel anytime'];

/**
 * 05 Subscription. Payments are not connected yet (RevenueCat / App Store come later),
 * so starting the trial records the date on the phone and opens the app.
 */
export default function SubscriptionScreen() {
  const c = useTheme();
  const { update } = useProfile();
  const start = () => {
    update({ trialStartedAt: new Date().toISOString(), onboarded: true });
    router.replace('/');
  };
  return (
    <Screen inStack footer={<Button title="Start my free trial" icon="arrow-forward" onPress={start} />}>
      <View style={{ alignItems: 'center', gap: 4 }}>
        <Title center>Get more out of</Title>
        <Wordmark size={30} />
      </View>
      <View style={{ gap: 14, marginTop: 8 }}>
        {PERKS.map((p) => (
          <View key={p} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Icon name="checkmark" size={20} color={c.accent} />
            <Text style={[Type.body, { color: c.text }]}>{p}</Text>
          </View>
        ))}
      </View>
      <View style={{ alignItems: 'center', marginVertical: 28 }}>
        <Sparkle size={96} color={c.accent} />
      </View>
      <Subtitle center>{`Free for ${TRIAL_DAYS} days, then ${PRICE} a month.`}</Subtitle>
    </Screen>
  );
}
