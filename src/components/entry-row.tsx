import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { Icon } from '@/components/ui';
import { Radius, Spacing, Type } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { KIND_META, whenLabel, type HistoryEntry } from '@/lib/history';

/** One row in History or Saved: icon, title, and when it was made. Opens the full result. */
export function EntryRow({ entry }: { entry: HistoryEntry }) {
  const c = useTheme();
  const meta = KIND_META[entry.kind];
  return (
    <Pressable
      onPress={() => router.push({ pathname: '/history/[id]', params: { id: entry.id } })}
      accessibilityRole="button"
      accessibilityLabel={`${entry.title}, ${meta.label}, ${whenLabel(entry.createdAt)}`}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.md,
        borderWidth: 1,
        borderRadius: Radius.md,
        padding: Spacing.md,
        backgroundColor: c.surface,
        borderColor: c.border,
        opacity: pressed ? 0.85 : 1,
      })}>
      <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: c.accentSoft, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={meta.icon} size={18} color={c.onAccentSoft} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text numberOfLines={2} style={[Type.callout, { color: c.text, fontWeight: '500' }]}>
          {entry.title}
        </Text>
        <Text style={[Type.caption, { color: c.textSecondary }]}>
          {meta.label} · {whenLabel(entry.createdAt)}
        </Text>
      </View>
      {entry.saved && <Icon name="heart" size={16} color={c.accent} />}
    </Pressable>
  );
}
