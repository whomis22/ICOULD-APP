import { router } from 'expo-router';
import { useState } from 'react';

import { Button, OptionRow, Screen, Subtitle, Title, type IconName } from '@/components/ui';
import { useProfile } from '@/lib/profile';
import { WRITING_STYLES, type WritingStyle } from '@/lib/types';

const ICONS: Record<WritingStyle, IconName> = {
  Natural: 'chatbubble-outline',
  Formal: 'briefcase-outline',
  'Short & simple': 'flash-outline',
  Detailed: 'document-text-outline',
  Friendly: 'heart-outline',
};

/** 14 My writing style. Used for every reply and piece of writing. */
export default function WritingStyleScreen() {
  const { profile, update } = useProfile();
  const [style, setStyle] = useState<WritingStyle>(profile.writingStyle ?? 'Natural');
  return (
    <Screen
      inStack
      footer={
        <Button
          title="Save preferences"
          variant="soft"
          onPress={() => {
            update({ writingStyle: style });
            router.back();
          }}
        />
      }>
      <Title center>My writing style</Title>
      <Subtitle center>{'How would you like\nI COULD to write?'}</Subtitle>
      {WRITING_STYLES.map((s) => (
        <OptionRow key={s} icon={ICONS[s]} title={s} selected={s === style} onPress={() => setStyle(s)} />
      ))}
    </Screen>
  );
}
