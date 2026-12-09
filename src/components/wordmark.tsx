import { Text, type TextStyle } from 'react-native';

import { useTheme } from '@/hooks/use-theme';

/** The I COULD wordmark: the name with an electric-blue full stop. Works on black and white. */
export function Wordmark({ size = 20, style }: { size?: number; style?: TextStyle }) {
  const c = useTheme();
  return (
    <Text
      accessibilityRole="header"
      accessibilityLabel="I COULD"
      style={[{ fontSize: size, fontWeight: '600', letterSpacing: size * 0.04, color: c.text }, style]}>
      I COULD<Text style={{ color: c.accent }}>.</Text>
    </Text>
  );
}
