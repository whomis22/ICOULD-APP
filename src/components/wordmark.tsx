import { Text, View, type TextStyle } from 'react-native';

import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/** The four-point sparkle from the mockups. */
export function Sparkle({ size = 18, color }: { size?: number; color?: string }) {
  const c = useTheme();
  return (
    <Text accessible={false} style={{ fontSize: size, lineHeight: size * 1.15, color: color ?? c.text }}>
      ✦
    </Text>
  );
}

/** The serif I COULD. wordmark, optionally with the sparkle above it. */
export function Wordmark({ size = 28, sparkle = false, style }: { size?: number; sparkle?: boolean; style?: TextStyle }) {
  const c = useTheme();
  return (
    <View style={{ alignItems: 'center', gap: 4 }}>
      {sparkle && <Sparkle size={size * 0.6} />}
      <Text
        accessibilityRole="header"
        accessibilityLabel="I COULD"
        style={[{ fontFamily: Fonts.wordmark, fontSize: size, lineHeight: size * 1.25, color: c.text }, style]}>
        I COULD.
      </Text>
    </View>
  );
}
