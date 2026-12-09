import { Body, Card, Label, Screen, Subtitle, Title } from '@/components/ui';
import { useProfile } from '@/lib/profile';
import { PRICE, TRIAL_DAYS, trialDaysLeft, trialEndDate } from '@/lib/trial';

export default function SubscriptionScreen() {
  const { profile } = useProfile();
  const left = trialDaysLeft(profile.trialStartedAt);
  return (
    <Screen inStack>
      <Title center>Subscription</Title>
      <Card>
        <Label>I COULD Premium</Label>
        <Body>
          {`${TRIAL_DAYS} days free, then ${PRICE} a month. Full access to every feature. Cancel anytime.`}
        </Body>
      </Card>
      <Card>
        <Label>Your plan</Label>
        <Body>
          {profile.trialStartedAt === null
            ? 'Your free trial hasn’t started.'
            : left && left > 0
              ? `Free trial, ${left} ${left === 1 ? 'day' : 'days'} left (until ${trialEndDate(profile.trialStartedAt).toLocaleDateString()}).`
              : `Your free trial ended on ${trialEndDate(profile.trialStartedAt).toLocaleDateString()}.`}
        </Body>
      </Card>
      <Subtitle>Payments aren’t switched on in this early version, so you won’t be charged.</Subtitle>
    </Screen>
  );
}
