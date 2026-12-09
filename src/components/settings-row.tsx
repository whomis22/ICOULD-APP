import { Pressable, Text, View } from 'react-native';

import { Icon, type IconName } from '@/components/ui';
import { Radius, Spacing, Type } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/** A Profile & Settings row (screen 20): icon, title, optional detail line, chevron. */
export function SettingsRow({ icon, title, detail, onPress }: { icon: IconName; title: string; detail?: string; onPress: () => void }) {
  const c = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={detail ? `${title}, ${detail}` : title}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.md,
        borderWidth: 1,
        borderRadius: Radius.md,
        paddingVertical: 14,
        paddingHorizontal: Spacing.md,
        backgroundColor: c.surface,
        borderColor: c.border,
        opacity: pressed ? 0.85 : 1,
      })}>
      <Icon name={icon} size={20} />
      <View style={{ flex: 1 }}>
        <Text style={[Type.callout, { color: c.text }]}>{title}</Text>
        {detail ? <Text style={[Type.caption, { color: c.accent }]}>{detail}</Text> : null}
      </View>
      <Icon name="chevron-forward" size={18} color={c.textSecondary} />
    </Pressable>
  );
}
