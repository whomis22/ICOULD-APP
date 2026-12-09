import { useState } from 'react';
import { Text, View } from 'react-native';

import { Body, Button, Card, Chips, CopyButton, Input, Label, Notice, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { post } from '@/lib/api';
import { CHANNELS, TONES, type Channel, type ReplyResult, type Tone } from '@/lib/types';

export default function ReplyScreen() {
  const c = useTheme();
  const [message, setMessage] = useState('');
  const [goal, setGoal] = useState('');
  const [channel, setChannel] = useState<Channel>('Text');
  const [tone, setTone] = useState<Tone>('Friendly');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReplyResult | null>(null);
  const [demo, setDemo] = useState(false);

  async function generate() {
    setLoading(true);
    setError(null);
    const res = await post<ReplyResult>('/api/reply', { message, goal, channel, tone });
    setLoading(false);
    if (!res.ok) return setError(res.error);
    setDemo(res.demo);
    setResult(res.data);
  }

  return (
    <Screen inStack title="Message assistant" subtitle="Paste a message or email. Get three ways to answer it.">
      <Label>The message you got</Label>
      <Input value={message} onChangeText={setMessage} placeholder="Paste it here…" />

      <Label>Where it’s going</Label>
      <Chips options={CHANNELS} value={channel} onChange={setChannel} />

      <Label>Tone</Label>
      <Chips options={TONES} value={tone} onChange={setTone} />

      <Label>What you want to say (optional)</Label>
      <Input
        value={goal}
        onChangeText={setGoal}
        placeholder="e.g. say no nicely, suggest Friday instead"
        style={{ minHeight: 64 }}
      />

      <Button
        title={result ? 'Try again' : 'Give me options'}
        onPress={generate}
        loading={loading}
        disabled={!message.trim()}
      />

      {error && <Notice>{error}</Notice>}
      {demo && result && (
        <Notice>Demo answers. Add your Anthropic API key to the server to get real replies.</Notice>
      )}

      {result && (
        <View style={{ gap: 12, marginTop: 8 }}>
          <Label>Quick read</Label>
          <Body style={{ color: c.textSecondary }}>{result.read}</Body>
          <Label>Your options</Label>
          {result.options.map((o, i) => (
            <Card key={i}>
              <Text style={{ color: c.text, fontSize: 13, fontWeight: '600', letterSpacing: 1 }}>
                {String(i + 1).padStart(2, '0')} · {o.label.toUpperCase()}
              </Text>
              <Body>{o.text}</Body>
              <CopyButton text={o.text} />
            </Card>
          ))}
        </View>
      )}
    </Screen>
  );
}
