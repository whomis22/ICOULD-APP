import { useState } from 'react';
import { Text, View } from 'react-native';

import { Body, Button, Card, Icon, Input, Notice, OptionRow, Screen, Title, type IconName } from '@/components/ui';
import { SaveButton } from '@/components/save-button';
import { Type } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { post } from '@/lib/api';
import { useHistory } from '@/lib/history';
import { THINK_MODES, type ThinkMode, type ThinkResult } from '@/lib/types';

const MODE_ICONS: Record<ThinkMode, IconName> = {
  'Brainstorm ideas': 'sparkles-outline',
  'Get advice': 'chatbubbles-outline',
  'Make decisions': 'git-branch-outline',
  'Create a plan': 'list-outline',
  'Solve a problem': 'construct-outline',
  Other: 'ellipsis-horizontal-circle-outline',
};

export default function ThinkScreen() {
  const c = useTheme();
  const [mode, setMode] = useState<ThinkMode>('Brainstorm ideas');
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ThinkResult | null>(null);
  const [demo, setDemo] = useState(false);
  const [entryId, setEntryId] = useState<string | null>(null);
  const { record } = useHistory();

  async function run() {
    setLoading(true);
    setError(null);
    const res = await post<ThinkResult>('/api/think', { mode, prompt });
    setLoading(false);
    if (!res.ok) return setError(res.error);
    setDemo(res.demo);
    setResult(res.data);
    const r = res.data;
    setEntryId(
      record({
        kind: 'think',
        title: r.title || prompt,
        text: [
          prompt.trim(),
          ...r.points.map((p, i) => `${i + 1}. ${p.title}\n${p.detail}`),
          r.next_step ? `Next step: ${r.next_step}` : '',
        ]
          .filter(Boolean)
          .join('\n\n'),
      }),
    );
  }

  if (result) {
    return (
      <Screen
        inStack
        footer={
          <Button
            title="Think about something else"
            onPress={() => {
              setResult(null);
              setPrompt('');
            }}
          />
        }>
        <Title>{result.title}</Title>
        <View style={{ alignSelf: 'flex-start' }}>
          <SaveButton id={entryId} />
        </View>
        {demo && <Notice>Demo answer. Add an AI key on the server to think through your own situation.</Notice>}
        {result.points.map((p, i) => (
          <Card key={i}>
            <Text style={[Type.headline, { color: c.text }]}>
              {i + 1}. {p.title}
            </Text>
            <Body style={{ color: c.textSecondary }}>{p.detail}</Body>
          </Card>
        ))}
        {!!result.next_step && (
          <Card style={{ backgroundColor: c.accentSoft, borderColor: c.accentSoft }}>
            <Text style={[Type.caption, { color: c.onAccentSoft, fontWeight: '600' }]}>Next step</Text>
            <Body style={{ color: c.onAccentSoft }}>{result.next_step}</Body>
          </Card>
        )}
      </Screen>
    );
  }

  return (
    <Screen
      inStack
      footer={<Button title="Continue" icon="arrow-forward" loading={loading} disabled={!prompt.trim()} onPress={run} />}>
      <View style={{ alignItems: 'center', gap: 8 }}>
        <Icon name="bulb-outline" size={30} />
        <Title center>What’s on your mind?</Title>
      </View>
      {THINK_MODES.map((m) => (
        <OptionRow key={m} icon={MODE_ICONS[m]} title={m} selected={m === mode} onPress={() => setMode(m)} />
      ))}
      <Input value={prompt} onChangeText={setPrompt} placeholder="Tell me a bit more…" style={{ minHeight: 90 }} />
      {error && <Notice>{error}</Notice>}
    </Screen>
  );
}
