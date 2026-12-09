import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { SaveButton } from '@/components/save-button';
import { Body, Card, CopyPill, EmptyState, Pill, Screen, Subtitle, Title } from '@/components/ui';
import { KIND_META, useHistory, whenLabel } from '@/lib/history';

/** One History or Saved item, in full. */
export default function HistoryEntryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { entries, remove } = useHistory();
  const entry = entries.find((e) => e.id === id);

  if (!entry) {
    return (
      <Screen inStack>
        <EmptyState icon="time-outline" title="Not found" body="This item was deleted or is no longer in your history." />
      </Screen>
    );
  }

  return (
    <Screen inStack>
      <Title>{entry.title}</Title>
      <Subtitle>
        {KIND_META[entry.kind].label} · {whenLabel(entry.createdAt)}
      </Subtitle>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        <CopyPill text={entry.text} />
        <SaveButton id={entry.id} />
        <Pill
          title="Delete"
          icon="trash-outline"
          onPress={() => {
            remove(entry.id);
            router.back();
          }}
        />
      </View>
      <Card>
        <Body selectable>{entry.text}</Body>
      </Card>
    </Screen>
  );
}
