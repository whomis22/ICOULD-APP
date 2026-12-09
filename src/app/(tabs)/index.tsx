import { router } from 'expo-router';
import { View } from 'react-native';

import { EmptyState, Label, ListRow, Screen } from '@/components/ui';
import { TOOLS } from '@/lib/tools';

export default function HomeScreen() {
  return (
    <Screen title="What can I help you with?" subtitle="Ask anything. Let’s figure it out.">
      <Label>Suggested</Label>
      <View style={{ gap: 10 }}>
        {TOOLS.map((t) => (
          <ListRow key={t.id} title={t.title} description={t.description} onPress={() => router.push(t.href)} />
        ))}
      </View>

      <Label>Recent conversations</Label>
      <EmptyState title="No conversations yet" body="Your recent conversations will appear here." />
    </Screen>
  );
}
