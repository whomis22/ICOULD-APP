import Ionicons from '@expo/vector-icons/Ionicons';
import { useRef, useState, type ComponentRef } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SaveButton } from '@/components/save-button';
import { Background, CopyIcon, EmptyState, Notice } from '@/components/ui';
import { MaxContentWidth, Radius, Spacing, Type } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { post } from '@/lib/api';
import { newId, useHistory } from '@/lib/history';
import type { ChatMessage, ChatResult } from '@/lib/types';

export default function AskScreen() {
  const c = useTheme();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [demo, setDemo] = useState(false);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  // One history entry per chat, updated after every answer.
  const [chatId] = useState(newId);
  const { record } = useHistory();

  async function send() {
    const text = draft.trim();
    if (!text || loading) return;
    const next: ChatMessage[] = [...messages, { role: 'user', text }];
    setMessages(next);
    setDraft('');
    setLoading(true);
    setError(null);
    const res = await post<ChatResult>('/api/chat', { messages: next });
    setLoading(false);
    if (!res.ok) return setError(res.error);
    setDemo(res.demo);
    const all: ChatMessage[] = [...next, { role: 'assistant', text: res.data.text }];
    setMessages(all);
    record({
      id: chatId,
      kind: 'ask',
      title: all[0].text,
      text: all.map((m) => `${m.role === 'user' ? 'You' : 'I COULD'}: ${m.text}`).join('\n\n'),
    });
  }

  return (
    <Background>
      <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1 }}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
          <ScrollView
            ref={scroll}
            onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}
            contentContainerStyle={{ padding: Spacing.lg, paddingTop: 60, gap: 12, flexGrow: 1 }}>
            <View style={{ width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', gap: 12, flexGrow: 1 }}>
              {messages.length === 0 && (
                <EmptyState icon="sparkles-outline" title="Ask anything" body="Chat, explore, discover. I remember what we’ve said in this chat." />
              )}
              {messages.length > 1 && (
                <View style={{ alignSelf: 'flex-end' }}>
                  <SaveButton id={chatId} />
                </View>
              )}
              {demo && <Notice>Demo mode. Add an AI key on the server to get real answers.</Notice>}
              {messages.map((m, i) =>
                m.role === 'user' ? (
                  <View key={i} style={{ alignSelf: 'flex-end', maxWidth: '82%', backgroundColor: c.accentSoft, borderRadius: Radius.lg, borderBottomRightRadius: 6, padding: 14 }}>
                    <Text style={[Type.body, { color: c.onAccentSoft }]}>{m.text}</Text>
                  </View>
                ) : (
                  <View key={i} style={{ alignSelf: 'flex-start', maxWidth: '88%', backgroundColor: c.surface, borderColor: c.border, borderWidth: 1, borderRadius: Radius.lg, borderBottomLeftRadius: 6, padding: 14, gap: 4 }}>
                    <Text selectable style={[Type.body, { color: c.text }]}>{m.text}</Text>
                    <View style={{ alignSelf: 'flex-start' }}>
                      <CopyIcon text={m.text} />
                    </View>
                  </View>
                ),
              )}
              {loading && <ActivityIndicator color={c.accent} style={{ alignSelf: 'flex-start', margin: 8 }} />}
              {error && <Notice>{error}</Notice>}
            </View>
          </ScrollView>
          <View style={{ paddingHorizontal: Spacing.lg, paddingBottom: Spacing.sm, width: '100%', maxWidth: MaxContentWidth + 48, alignSelf: 'center' }}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 8, backgroundColor: c.surfaceSolid, borderColor: c.border, borderWidth: 1, borderRadius: Radius.lg, padding: 6, paddingLeft: 16 }}>
              <TextInput
                value={draft}
                onChangeText={setDraft}
                placeholder="Ask anything…"
                placeholderTextColor={c.textSecondary}
                multiline
                onSubmitEditing={send}
                style={[Type.body, { flex: 1, color: c.text, maxHeight: 120, paddingVertical: 8 }]}
              />
              <Pressable
                onPress={send}
                disabled={!draft.trim() || loading}
                accessibilityRole="button"
                accessibilityLabel="Send"
                style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: c.inverse, alignItems: 'center', justifyContent: 'center', opacity: !draft.trim() || loading ? 0.4 : 1 }}>
                <Ionicons name="arrow-forward" size={20} color={c.onInverse} />
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Background>
  );
}
