import { Tabs, TabList, TabSlot, TabTrigger, type TabListProps, type TabTriggerSlotProps } from 'expo-router/ui';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList asChild>
        <Bar>
          <TabTrigger name="index" href="/" asChild>
            <TabButton>Home</TabButton>
          </TabTrigger>
          <TabTrigger name="explore" href="/explore" asChild>
            <TabButton>Explore</TabButton>
          </TabTrigger>
          <TabTrigger name="history" href="/history" asChild>
            <TabButton>History</TabButton>
          </TabTrigger>
          <TabTrigger name="saved" href="/saved" asChild>
            <TabButton>Saved</TabButton>
          </TabTrigger>
          <TabTrigger name="profile" href="/profile" asChild>
            <TabButton>Profile</TabButton>
          </TabTrigger>
        </Bar>
      </TabList>
    </Tabs>
  );
}

function Bar({ children, ...props }: TabListProps) {
  const c = useTheme();
  return (
    <View {...props} style={styles.bar}>
      <View style={[styles.inner, { backgroundColor: c.surface, borderColor: c.border }]}>{children}</View>
    </View>
  );
}

type TabButtonProps = Omit<TabTriggerSlotProps, 'ref'> & Pick<ComponentProps<typeof Pressable>, 'ref'>;

function TabButton({ children, isFocused, ...props }: TabButtonProps) {
  const c = useTheme();
  return (
    <Pressable {...props} style={[styles.tab, isFocused && { backgroundColor: c.accent }]}>
      <Text style={[styles.tabText, { color: isFocused ? c.onAccent : c.textSecondary }]}>{children}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: { position: 'absolute', bottom: Spacing.lg, left: 0, right: 0, alignItems: 'center' },
  inner: { flexDirection: 'row', gap: Spacing.xs, padding: Spacing.xs, borderRadius: Radius.pill, borderWidth: 1 },
  tab: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: Radius.pill },
  tabText: { fontSize: 13, fontWeight: '600' },
});
