import { router } from 'expo-router';
import { useState, type ComponentProps } from 'react';
import { TextInput, View } from 'react-native';

import { Button, Icon, Notice, Screen, Subtitle, Title, type IconName } from '@/components/ui';
import { Wordmark } from '@/components/wordmark';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useProfile } from '@/lib/profile';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** 01 Create account. Saved on the phone until accounts (and Apple / Google sign-in) are set up. */
export default function CreateAccountScreen() {
  const c = useTheme();
  const { profile, update } = useProfile();
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [error, setError] = useState<string | null>(null);

  const submit = () => {
    if (!name.trim()) return setError('Please add your name.');
    if (!EMAIL.test(email.trim())) return setError('Please check your email address.');
    setError(null);
    update({ name: name.trim(), email: email.trim() });
    router.push('/onboarding/welcome');
  };

  const field = (icon: IconName, props: ComponentProps<typeof TextInput>) => (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, borderWidth: 1, borderColor: c.border, backgroundColor: c.surface, borderRadius: Radius.md, paddingHorizontal: Spacing.md }}>
      <Icon name={icon} size={18} color={c.textSecondary} />
      <TextInput placeholderTextColor={c.textSecondary} {...props} style={{ flex: 1, paddingVertical: 14, fontSize: 16, color: c.text }} />
    </View>
  );

  return (
    <Screen center footer={<Button title="Continue" onPress={submit} />}>
      <View style={{ alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Wordmark sparkle size={34} />
        <Title center style={{ marginTop: 16 }}>
          Let’s get started.
        </Title>
        <Subtitle center>{'Your personal assistant\nis just a few steps away.'}</Subtitle>
      </View>
      {field('person-outline', { placeholder: 'Full name', value: name, onChangeText: setName, autoComplete: 'name', textContentType: 'name', accessibilityLabel: 'Full name' })}
      {field('mail-outline', {
        placeholder: 'Email address',
        value: email,
        onChangeText: setEmail,
        autoComplete: 'email',
        keyboardType: 'email-address',
        autoCapitalize: 'none',
        textContentType: 'emailAddress',
        accessibilityLabel: 'Email address',
        onSubmitEditing: submit,
      })}
      {error && <Notice>{error}</Notice>}
    </Screen>
  );
}
