import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs, TabList, TabSlot, TabTrigger, type TabListProps, type TabTriggerSlotProps } from 'expo-router/ui';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { IconName } from '@/components/ui';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList asChild>
        <Bar>
          <TabTrigger name="index" href="/" asChild>
            <TabButton icon="home-outline">Home</TabButton>
          </TabTrigger>
          <TabTrigger name="history" href="/history" asChild>
            <TabButton icon="time-outline">History</TabButton>
          </TabTrigger>
          <TabTrigger name="profile" href="/profile" asChild>
            <TabButton icon="person-outline">Profile</TabButton>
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
      <View style={[styles.inner, { backgroundColor: c.surfaceSolid, borderColor: c.border }]}>{children}</View>
    </View>
  );
}

type TabButtonProps = Omit<TabTriggerSlotProps, 'ref'> &
  Pick<ComponentProps<typeof Pressable>, 'ref'> & { icon: IconName };

function TabButton({ children, isFocused, icon, ...props }: TabButtonProps) {
  const c = useTheme();
  const color = isFocused ? c.accent : c.textSecondary;
  return (
    <Pressable {...props} style={styles.tab}>
      <Ionicons name={isFocused ? (icon.replace('-outline', '') as IconName) : icon} size={22} color={color} />
      <Text style={[styles.tabText, { color }]}>{children}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: { position: 'absolute', bottom: Spacing.md, left: 0, right: 0, alignItems: 'center' },
  inner: { flexDirection: 'row', gap: Spacing.lg, paddingVertical: Spacing.sm, paddingHorizontal: Spacing.xl, borderRadius: Radius.lg, borderWidth: 1 },
  tab: { alignItems: 'center', gap: 2, paddingHorizontal: Spacing.sm },
  tabText: { fontSize: 12, fontWeight: '500' },
});
