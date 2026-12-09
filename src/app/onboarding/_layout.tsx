import { Stack } from 'expo-router';

/** Onboarding: 01 Create account, 02 Welcome, 03 Help with, 04 Personalise, 05 Subscription. */
export default function OnboardingLayout() {
  return (
    <Stack
      screenOptions={{
        headerShadowVisible: false,
        headerTransparent: true,
        headerBackButtonDisplayMode: 'minimal',
        title: '',
      }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
}
