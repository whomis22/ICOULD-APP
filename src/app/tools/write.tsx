import { useState } from 'react';
import { TextInput, View } from 'react-native';

import {
  Body,
  Button,
  Card,
  Chips,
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

import { TONES, WRITING_TYPES, type Tone, type WriteRequest, type WriteResult, type WritingType } from '@/lib/types';

const TYPE_ICONS: Record<WritingType, IconName> = {
  'Text message': 'chatbubble-outline',
  Email: 'mail-outline',
  'Work message': 'briefcase-outline',
  Apology: 'heart-outline',
  Application: 'document-text-outline',
  'Social media caption': 'camera-outline',
  Other: 'ellipsis-horizontal-circle-outline',
};

type Step = 'type' | 'workspace' | 'result';
type Busy = false | 'generate' | 'shorter' | 'more formal';

export default function WriteScreen() {
  const c = useTheme();
  const [step, setStep] = useState<Step>('type');
  const [type, setType] = useState<WritingType>('Text message');
  const [audience, setAudience] = useState('');
  const [purpose, setPurpose] = useState('');
  const [tone, setTone] = useState<Tone>('Friendly');
  const [text, setText] = useState('');
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState<Busy>(false);
  const [error, setError] = useState<string | null>(null);
  const [demo, setDemo] = useState(false);
  const [entryId, setEntryId] = useState<string | null>(null);
  const { record } = useHistory();
  const { profile } = useProfile();

  async function run(revise?: WriteRequest['revise']) {
    setBusy(revise ? revise.instruction : 'generate');
    setError(null);
    const res = await post<WriteResult>('/api/write', { type, audience, purpose, tone, revise, style: profile.writingStyle });
    setBusy(false);
    if (!res.ok) return setError(res.error);
    setDemo(res.demo);
    setText(res.data.text);
    // A revision updates the same history entry instead of adding another.
    setEntryId(record({ id: revise ? (entryId ?? undefined) : undefined, kind: 'write', title: `${type}: ${purpose.trim()}`, text: res.data.text }));
    setEditing(false);
    setStep('result');
  }

  if (step === 'result') {
    return (
      <Screen inStack footer={<Button title="Write something new" variant="soft" onPress={() => setStep('type')} />}>
        <Title>Your {type.toLowerCase()}</Title>
        {demo && <Notice>Demo text. Add an AI key on the server to write your own.</Notice>}
        <Card>
          {editing ? (
            <TextInput multiline value={text} onChangeText={setText} style={[Type.body, { color: c.text, minHeight: 160 }]} />
          ) : (
            <Body selectable>{text}</Body>
          )}
        </Card>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          <CopyPill text={text} />
          <SaveButton id={entryId} />
          <Pill title={editing ? 'Done' : 'Edit'} icon="create-outline" onPress={() => setEditing((e) => !e)} />
          <Pill
            title={busy === 'shorter' ? 'Working…' : 'Make shorter'}
            disabled={!!busy}
            onPress={() => run({ draft: text, instruction: 'shorter' })}
          />
          <Pill
            title={busy === 'more formal' ? 'Working…' : 'Make more formal'}
            disabled={!!busy}
            onPress={() => run({ draft: text, instruction: 'more formal' })}
          />
        </View>
        {error && <Notice>{error}</Notice>}
      </Screen>
    );
  }

  if (step === 'workspace') {
    return (
      <Screen
        inStack
        footer={
          <Button
            title="Generate"
            variant="soft"
            icon="sparkles"
            loading={busy === 'generate'}
            disabled={!purpose.trim()}
            onPress={() => run()}
          />
        }>
        <Title>{type}</Title>
        <Label>Who is it for?</Label>
        <Input value={audience} onChangeText={setAudience} placeholder="e.g. my boss" multiline={false} style={{ minHeight: 0 }} />
        <Label>What’s the purpose?</Label>
        <Input value={purpose} onChangeText={setPurpose} placeholder="e.g. request time off next week" style={{ minHeight: 90 }} />
        <Label>Tone</Label>
        <Chips options={TONES} value={tone} onChange={setTone} />
        {error && <Notice>{error}</Notice>}
      </Screen>
    );
  }

  return (
    <Screen inStack footer={<Button title="Continue" icon="arrow-forward" onPress={() => setStep('workspace')} />}>
      <Title>What do you want to write?</Title>
      <Subtitle>Create the perfect message ♡</Subtitle>
      {WRITING_TYPES.map((t) => (
        <OptionRow key={t} icon={TYPE_ICONS[t]} title={t} selected={t === type} onPress={() => setType(t)} />
      ))}
    </Screen>
  );
}
