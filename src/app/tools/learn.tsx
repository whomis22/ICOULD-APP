import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';

import { Body, Button, Card, Chips, Input, Label, Notice, Screen } from '@/components/ui';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { post } from '@/lib/api';
import { LEVELS, MODES, type LearnImage, type LearnResult, type Level, type Mode } from '@/lib/types';

type Picked = LearnImage & { uri: string };

const toMediaType = (mime?: string | null): LearnImage['mediaType'] =>
  mime === 'image/png' || mime === 'image/webp' || mime === 'image/gif' ? mime : 'image/jpeg';

export default function LearnScreen() {
  const c = useTheme();
  const [question, setQuestion] = useState('');
  const [photo, setPhoto] = useState<Picked | null>(null);
  const [level, setLevel] = useState<Level>('Secondary');
  const [mode, setMode] = useState<Mode>('Explain it');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<LearnResult | null>(null);
  const [demo, setDemo] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);

  async function pick(source: 'camera' | 'library') {
    setError(null);
    const opts: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 0.6, base64: true };
    if (source === 'camera') {
      const perm = await ImagePicker.requestCameraPermissionsAsync();
      if (!perm.granted) return setError('Camera access is off. You can turn it on in Settings.');
    }
    const res =
      source === 'camera' ? await ImagePicker.launchCameraAsync(opts) : await ImagePicker.launchImageLibraryAsync(opts);
    const asset = res.canceled ? null : res.assets[0];
    if (!asset?.base64) return;
    setPhoto({ uri: asset.uri, base64: asset.base64, mediaType: toMediaType(asset.mimeType) });
  }

  async function explain() {
    setLoading(true);
    setError(null);
    setShowAnswer(false);
    const image = photo ? { base64: photo.base64, mediaType: photo.mediaType } : undefined;
    const res = await post<LearnResult>('/api/learn', { question, level, mode, image });
    setLoading(false);
    if (!res.ok) return setError(res.error);
    setDemo(res.demo);
    setResult(res.data);
  }

  return (
    <Screen inStack title="Learning assistant" subtitle="Snap your homework or type a question. Understand it step by step.">
      <Label>Your homework</Label>
      {photo ? (
        <View style={{ gap: 8 }}>
          <Image
            source={{ uri: photo.uri }}
            style={{ width: '100%', aspectRatio: 4 / 3, borderRadius: Radius.md, backgroundColor: c.surface }}
            contentFit="contain"
          />
          <Pressable onPress={() => setPhoto(null)} accessibilityRole="button">
            <Text style={{ color: c.textSecondary, fontWeight: '600' }}>Remove photo</Text>
          </Pressable>
        </View>
      ) : (
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {Platform.OS !== 'web' && (
            <View style={{ flex: 1 }}>
              <Button title="Take photo" variant="outline" onPress={() => pick('camera')} />
            </View>
          )}
          <View style={{ flex: 1 }}>
            <Button title="Upload photo" variant="outline" onPress={() => pick('library')} />
          </View>
        </View>
      )}
      <Input
        value={question}
        onChangeText={setQuestion}
        placeholder={photo ? 'Anything to add? e.g. "just question 3"' : 'Or type the question here…'}
        style={{ minHeight: 88 }}
      />

      <Label>Level</Label>
      <Chips options={LEVELS} value={level} onChange={setLevel} />

      <Label>How should I help?</Label>
      <Chips options={MODES} value={mode} onChange={setMode} />

      <Button
        title={result ? 'Explain again' : 'Help me understand'}
        onPress={explain}
        loading={loading}
        disabled={!question.trim() && !photo}
      />

      {error && <Notice>{error}</Notice>}
      {demo && result && <Notice>Demo answer. Add your Anthropic API key to the server to get real help.</Notice>}

      {result && (
        <View style={{ gap: 12, marginTop: 8 }}>
          <Label>{result.subject}</Label>
          <Text style={{ color: c.text, fontSize: 24, fontWeight: '600', letterSpacing: -0.4 }}>{result.title}</Text>
          <Body>{result.simple_explanation}</Body>

          {result.steps.map((s, i) => (
            <Card key={i}>
              <Text style={{ color: c.textSecondary, fontSize: 12, fontWeight: '600', letterSpacing: 1.5 }}>
                STEP {i + 1}
              </Text>
              <Text style={{ color: c.text, fontSize: 17, fontWeight: '600' }}>{s.title}</Text>
              <Body>{s.detail}</Body>
            </Card>
          ))}

          {!!result.answer &&
            (showAnswer ? (
              <View style={{ backgroundColor: c.inverse, borderRadius: Radius.lg, padding: 20, gap: 6 }}>
                <Text style={{ color: c.onInverse, fontSize: 12, fontWeight: '600', letterSpacing: 1.5 }}>ANSWER</Text>
                <Text style={{ color: c.onInverse, fontSize: 18, fontWeight: '600' }}>{result.answer}</Text>
              </View>
            ) : (
              <Button title="Show the answer" variant="outline" onPress={() => setShowAnswer(true)} />
            ))}

          {!!result.check_question && (
            <Card>
              <Text style={{ color: c.textSecondary, fontSize: 12, fontWeight: '600', letterSpacing: 1.5 }}>
                YOUR TURN
              </Text>
              <Body>{result.check_question}</Body>
            </Card>
          )}
        </View>
      )}
    </Screen>
  );
}
