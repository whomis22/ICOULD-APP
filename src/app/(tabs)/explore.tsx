import { router } from 'expo-router';
import { View } from 'react-native';

import { Label, ListRow, Screen } from '@/components/ui';
import { CATEGORIES, TOOLS } from '@/lib/tools';

export default function ExploreScreen() {
  return (
    <Screen title="Explore" subtitle="Every I COULD tool, in one place.">
      {CATEGORIES.map((cat) => (
        <View key={cat} style={{ gap: 10 }}>
          <Label>{cat}</Label>
          {TOOLS.filter((t) => t.category === cat).map((t) => (
            <ListRow key={t.id} title={t.title} description={t.description} onPress={() => router.push(t.href)} />
          ))}
        </View>
      ))}
    </Screen>
  );
}
