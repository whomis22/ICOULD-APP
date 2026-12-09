import { router } from 'expo-router';
import { View } from 'react-native';

import { Button, Screen, Subtitle, Tile, Title } from '@/components/ui';
import { Wordmark } from '@/components/wordmark';

export default function HomeScreen() {
  return (
    <Screen>
      <View style={{ alignItems: 'center', gap: 6, marginTop: 8, marginBottom: 8 }}>
        <Wordmark sparkle size={30} />
        <Title center style={{ marginTop: 12 }}>
          Hi there ♡
        </Title>
        <Subtitle center>What would you like help with?</Subtitle>
      </View>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Tile icon="chatbubble-outline" label={'Let’s\nreply'} onPress={() => router.push('/tools/reply')} />
        <Tile icon="pencil-outline" label={'Let’s\nwrite'} onPress={() => router.push('/tools/write')} />
      </View>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Tile icon="bulb-outline" label={'Let’s\nthink'} onPress={() => router.push('/tools/think')} />
        <Tile icon="school-outline" label={'Help me\nlearn'} onPress={() => router.push('/tools/learn')} />
      </View>
      <Button variant="ghost" title="Ask anything" icon="arrow-forward" onPress={() => router.push('/tools/ask')} />
    </Screen>
  );
}
