import { Pressable, Text } from 'react-native';

import { Icon } from '@/components/ui';
import { Radius, Type } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useHistory } from '@/lib/history';

/** Heart pill that saves a result to Saved (screen 18), or removes it again. */
export function SaveButton({ id }: { id: string | null }) {
  const c = useTheme();
  const { entries, toggleSaved } = useHistory();
  const saved = !!entries.find((e) => e.id === id)?.saved;
  if (!id) return null;
  return (
    <Pressable
      onPress={() => toggleSaved(id)}
      accessibilityRole="button"
      accessibilityState={{ selected: saved }}
      accessibilityLabel={saved ? 'Saved. Tap to remove from Saved' : 'Save'}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        borderWidth: 1,
        borderRadius: Radius.pill,
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderColor: saved ? c.accentSoft : c.border,
        backgroundColor: saved ? c.accentSoft : c.surface,
        opacity: pressed ? 0.8 : 1,
      })}>
      <Icon name={saved ? 'heart' : 'heart-outline'} size={16} color={saved ? c.accent : c.text} />
      <Text style={[Type.caption, { color: saved ? c.onAccentSoft : c.text, fontWeight: '500' }]}>{saved ? 'Saved' : 'Save'}</Text>
    </Pressable>
  );
}
