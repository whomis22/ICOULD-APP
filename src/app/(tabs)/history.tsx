import { router } from 'expo-router';
import { useState } from 'react';
import { TextInput, View } from 'react-native';

import { EntryRow } from '@/components/entry-row';
import { EmptyState, Icon, Pill, Screen, Title } from '@/components/ui';
import { Radius, Spacing, Type } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useHistory } from '@/lib/history';

/** 19 History: everything made so far, newest first, with search. Saved is one tap away. */
export default function HistoryScreen() {
  const c = useTheme();
  const { entries } = useHistory();
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const shown = q ? entries.filter((e) => e.title.toLowerCase().includes(q) || e.text.toLowerCase().includes(q)) : entries;
  const savedCount = entries.filter((e) => e.saved).length;

  return (
    <Screen>
      <Title center>History</Title>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, borderWidth: 1, borderColor: c.border, backgroundColor: c.surface, borderRadius: Radius.pill, paddingHorizontal: Spacing.md }}>
        <Icon name="search" size={18} color={c.textSecondary} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search conversations…"
          placeholderTextColor={c.textSecondary}
          accessibilityLabel="Search conversations"
          style={[Type.callout, { flex: 1, paddingVertical: 12, color: c.text }]}
        />
      </View>
      <View style={{ alignSelf: 'flex-start' }}>
        <Pill title={`Saved (${savedCount})`} icon="heart-outline" onPress={() => router.push('/saved')} />
      </View>
      {entries.length === 0 ? (
        <EmptyState icon="time-outline" title="No conversations yet" body="Replies, writing and answers you create will be listed here." />
      ) : shown.length === 0 ? (
        <EmptyState icon="search" title="Nothing found" body={`Nothing in your history matches “${query.trim()}”.`} />
      ) : (
        shown.map((e) => <EntryRow key={e.id} entry={e} />)
      )}
    </Screen>
  );
}
