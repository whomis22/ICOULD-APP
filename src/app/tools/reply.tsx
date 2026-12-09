import { useState } from 'react';
import { TextInput, View } from 'react-native';

import {
  Body,
  Button,
  Card,
  Chips,
  CopyIcon,
  CopyPill,
  Input,
  Label,
  Notice,
  OptionRow,
  Pill,
  Screen,
  Subtitle,
  Title,
  type IconName,
} from '@/components/ui';
import { SaveButton } from '@/components/save-button';
import { Type } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { post } from '@/lib/api';
import { useHistory } from '@/lib/history';
import { useProfile } from '@/lib/profile';

import { TONES, type ReplyResult, type Tone } from '@/lib/types';

const QUICK_TONES = ['Friendly', 'Confident', 'Direct', 'Funny', 'Mature', 'Flirty'] as const satisfies readonly Tone[];

const TONE_ICONS: Record<Tone, IconName> = {
  Friendly: 'happy-outline',
  Confident: 'flash-outline',
  Professional: 'briefcase-outline',
  Casual: 'cafe-outline',
  Direct: 'arrow-forward-circle-outline',
  Funny: 'sparkles-outline',
  Mature: 'leaf-outline',
  Flirty: 'heart-outline',
};

type Step = 'compose' | 'tones' | 'results';

export default function ReplyScreen() {
  const c = useTheme();
  const [step, setStep] = useState<Step>('compose');
  const [message, setMessage] = useState('');
  const [tone, setTone] = useState<Tone>('Friendly');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReplyResult | null>(null);
  const [demo, setDemo] = useState(false);
  const [editing, setEditing] = useState(false);
  const [entryId, setEntryId] = useState<string | null>(null);
  const { record } = useHistory();
  const { profile } = useProfile();

  async function generate() {
    setLoading(true);
    setError(null);
    const res = await post<ReplyResult>('/api/reply', { message, tone, style: profile.writingStyle });
    setLoading(false);
    if (!res.ok) return setError(res.error);
    setDemo(res.demo);
    setResult(res.data);
    setEntryId(
      record({
        kind: 'reply',
        title: `Reply to “${message.trim().slice(0, 40)}”`,
        text: `${res.data.read}\n\n${res.data.replies.map((r, i) => `${i + 1}. ${r}`).join('\n\n')}`,
      }),
    );
    setEditing(false);
    setStep('results');
  }

  if (step === 'tones') {
    return (
      <Screen inStack footer={<Button title="Done" variant="soft" onPress={() => setStep('compose')} />}>
        <Title>Choose your tone</Title>
        {TONES.map((t) => (
          <OptionRow key={t} icon={TONE_ICONS[t]} title={t} selected={t === tone} onPress={() => setTone(t)} />
        ))}
      </Screen>
    );
  }

  if (step === 'results' && result) {
    const all = result.replies.join('\n\n');
    return (
      <Screen
        inStack
        footer={
          <View style={{ flexDirection: 'row', gap: 10, justifyContent: 'center' }}>
            <Pill title={editing ? 'Done editing' : 'Edit'} icon="create-outline" onPress={() => setEditing((e) => !e)} />
            <CopyPill text={all} title="Copy all" />
            <SaveButton id={entryId} />
            <Pill title="New tone" icon="color-palette-outline" onPress={() => setStep('compose')} />
          </View>
        }>
        <Title>Suggested replies</Title>
        {demo && <Notice>Demo answers. Add an AI key on the server to get real replies.</Notice>}
        <Subtitle>{result.read}</Subtitle>
        {result.replies.map((r, i) => (
          <Card key={i} style={{ flexDirection: 'row', alignItems: 'center' }}>
            {editing ? (
              <TextInput
                multiline
                value={r}
                onChangeText={(t) =>
                  setResult((prev) => prev && { ...prev, replies: prev.replies.map((x, j) => (j === i ? t : x)) })
                }
                style={[Type.body, { flex: 1, color: c.text }]}
              />
            ) : (
              <Body selectable style={{ flex: 1 }}>
                {r}
              </Body>
            )}
            <CopyIcon text={r} />
          </Card>
        ))}
        <Button title="Try again" variant="soft" icon="sparkles" loading={loading} onPress={generate} />
        {error && <Notice>{error}</Notice>}
      </Screen>
    );
  }

  return (
    <Screen inStack>
      <Title>Let’s reply</Title>
      <Subtitle>Get the perfect response ♡</Subtitle>
      <Input
        value={message}
        onChangeText={setMessage}
        placeholder="Paste the message you got…"
        style={{ borderBottomRightRadius: 6 }}
      />
      <Label>Choose a tone:</Label>
      <Chips options={QUICK_TONES.includes(tone as (typeof QUICK_TONES)[number]) ? QUICK_TONES : [...QUICK_TONES, tone]} value={tone} onChange={setTone} />
      <Pill title="More tones" icon="ellipsis-horizontal" onPress={() => setStep('tones')} />
      <Button title="Generate" variant="soft" icon="sparkles" loading={loading} disabled={!message.trim()} onPress={generate} />
      {error && <Notice>{error}</Notice>}
    </Screen>
  );
}
