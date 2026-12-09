import { Image } from 'expo-image';
import { useState } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';

import {
  Body,
  Button,
  Card,
  Icon,
  Input,
  Label,
  Notice,
  Pill,
  Screen,
  Title,
  type IconName,
} from '@/components/ui';
import { SaveButton } from '@/components/save-button';
import { Radius, Type } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { post } from '@/lib/api';
import { useHistory } from '@/lib/history';
import { pickImage, type PickedImage } from '@/lib/pick-image';
import { SUBJECTS, type LearnResult, type Subject } from '@/lib/types';

const SUBJECT_ICONS: Record<Subject, IconName> = {
  Maths: 'calculator-outline',
  English: 'book-outline',
  Science: 'flask-outline',
  History: 'library-outline',
  Geography: 'earth-outline',
  Other: 'ellipsis-horizontal-circle-outline',
};

export default function LearnScreen() {
  const c = useTheme();
  const [subject, setSubject] = useState<Subject>('Maths');
  const [question, setQuestion] = useState('');
  const [photo, setPhoto] = useState<PickedImage | null>(null);
  const [loading, setLoading] = useState<false | 'ask' | 'simpler'>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<LearnResult | null>(null);
  const [demo, setDemo] = useState(false);
  const [entryId, setEntryId] = useState<string | null>(null);
  const { record } = useHistory();

  async function pick(source: 'camera' | 'library') {
    setError(null);
    const r = await pickImage(source);
    if (typeof r === 'string') setError(r);
    else if (r) setPhoto(r);
  }

  async function ask(simpler = false) {
    setLoading(simpler ? 'simpler' : 'ask');
    setError(null);
    const image = photo ? { base64: photo.base64, mediaType: photo.mediaType } : undefined;
    const res = await post<LearnResult>('/api/learn', { question, subject, image, simpler });
    setLoading(false);
    if (!res.ok) return setError(res.error);
    setDemo(res.demo);
    setResult(res.data);
    const r = res.data;
    setEntryId(
      record({
        id: simpler ? (entryId ?? undefined) : undefined,
        kind: 'learn',
        title: `${subject}: ${r.title || question.trim() || 'Photo question'}`,
        text: [
          question.trim() || '(Question from a photo)',
          r.answer ? `Answer: ${r.answer}` : '',
          r.explanation,
          r.steps.length ? `Step-by-step:\n${r.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}` : '',
          r.remember ? `Remember: ${r.remember}` : '',
          r.practice ? `Your turn: ${r.practice}` : '',
        ]
          .filter(Boolean)
          .join('\n\n'),
      }),
    );
  }

  function reset() {
    setResult(null);
    setQuestion('');
    setPhoto(null);
    setError(null);
  }

  if (result) {
    return (
      <Screen inStack footer={<Button title="Ask another question" onPress={reset} />}>
        <View style={{ alignItems: 'center', gap: 8 }}>
          <Icon name="bulb-outline" size={30} />
          <Title center>Here’s the answer!</Title>
          <SaveButton id={entryId} />
        </View>
        {demo && <Notice>Demo answer. Add an AI key on the server to get help with your own question.</Notice>}
        {!!result.answer && (
          <Card style={{ alignItems: 'center', paddingVertical: 20 }}>
            <Text style={[Type.display, { color: c.text, textAlign: 'center' }]}>{result.answer}</Text>
          </Card>
        )}
        <Body>{result.explanation}</Body>
        {result.steps.length > 0 && (
          <>
            <Label>Step-by-step:</Label>
            {result.steps.map((s, i) => (
              <Card key={i} style={{ flexDirection: 'row', gap: 10 }}>
                <Text style={[Type.headline, { color: c.accent }]}>{i + 1}.</Text>
                <Body style={{ flex: 1 }}>{s}</Body>
              </Card>
            ))}
          </>
        )}
        {!!result.remember && (
          <Card style={{ backgroundColor: c.accentSoft, borderColor: c.accentSoft }}>
            <Body style={{ color: c.onAccentSoft }}>{result.remember}</Body>
          </Card>
        )}
        {!!result.practice && (
          <Card>
            <Text style={[Type.caption, { color: c.textSecondary }]}>Your turn</Text>
            <Body>{result.practice}</Body>
          </Card>
        )}
        <Button title="Explain it more simply" variant="soft" loading={loading === 'simpler'} onPress={() => ask(true)} />
        {error && <Notice>{error}</Notice>}
      </Screen>
    );
  }

  return (
    <Screen
      inStack
      footer={
        <Button
          title="Ask a question"
          icon="arrow-forward"
          loading={loading === 'ask'}
          disabled={!question.trim() && !photo}
          onPress={() => ask(false)}
        />
      }>
      <Title>What do you need help with?</Title>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {SUBJECTS.map((s) => {
          const on = s === subject;
          return (
            <Pressable
              key={s}
              onPress={() => setSubject(s)}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
              style={{
                width: '31%',
                flexGrow: 1,
                aspectRatio: 1.05,
                borderRadius: Radius.md,
                borderWidth: 1,
                borderColor: on ? c.accentSoft : c.border,
                backgroundColor: on ? c.accentSoft : c.surface,
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}>
              <Icon name={SUBJECT_ICONS[s]} size={26} color={on ? c.onAccentSoft : c.text} />
              <Text style={[Type.caption, { color: on ? c.onAccentSoft : c.text, fontWeight: '500' }]}>{s}</Text>
            </Pressable>
          );
        })}
      </View>

      {photo ? (
        <View style={{ gap: 8 }}>
          <Image
            source={{ uri: photo.uri }}
            style={{ width: '100%', aspectRatio: 4 / 3, borderRadius: Radius.md, backgroundColor: c.surface }}
            contentFit="contain"
          />
          <Pill title="Remove photo" icon="close" onPress={() => setPhoto(null)} />
        </View>
      ) : (
        <View style={{ flexDirection: 'row', gap: 10 }}>
          {Platform.OS !== 'web' && <Pill title="Take photo" icon="camera-outline" onPress={() => pick('camera')} />}
          <Pill title="Upload photo" icon="image-outline" onPress={() => pick('library')} />
        </View>
      )}
      <Input
        value={question}
        onChangeText={setQuestion}
        placeholder={photo ? 'Anything to add? e.g. “just question 3”' : 'Type your question, e.g. 3(x + 2) = 15'}
        style={{ minHeight: 90 }}
      />
      {error && <Notice>{error}</Notice>}
    </Screen>
  );
}
