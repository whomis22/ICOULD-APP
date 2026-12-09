import * as Clipboard from 'expo-clipboard';
import { useState, type ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
  type TextStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MaxContentWidth, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function Screen({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  const c = useTheme();
  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: c.background }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scroll}
        contentInsetAdjustmentBehavior="automatic">
        <View style={styles.column}>
          <Text style={[styles.brand, { color: c.textSecondary }]}>I COULD</Text>
          <Text style={[styles.title, { color: c.text }]}>{title}</Text>
          <Text style={[styles.subtitle, { color: c.textSecondary }]}>{subtitle}</Text>
          {children}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export function Label({ children }: { children: ReactNode }) {
  const c = useTheme();
  return <Text style={[styles.label, { color: c.textSecondary }]}>{children}</Text>;
}

export function Body({ children, style }: { children: ReactNode; style?: TextStyle }) {
  const c = useTheme();
  return <Text style={[styles.body, { color: c.text }, style]}>{children}</Text>;
}

export function Input(props: TextInputProps) {
  const c = useTheme();
  return (
    <TextInput
      placeholderTextColor={c.textSecondary}
      multiline
      textAlignVertical="top"
      {...props}
      style={[
        styles.input,
        { backgroundColor: c.surface, color: c.text, borderColor: c.border },
        props.style,
      ]}
    />
  );
}

export function Chips<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  const c = useTheme();
  return (
    <View style={styles.chips}>
      {options.map((o) => {
        const on = o === value;
        return (
          <Pressable
            key={o}
            onPress={() => onChange(o)}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            style={[
              styles.chip,
              { borderColor: on ? c.inverse : c.border, backgroundColor: on ? c.inverse : 'transparent' },
            ]}>
            <Text style={[styles.chipText, { color: on ? c.onInverse : c.text }]}>{o}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function Button({
  title,
  onPress,
  loading,
  disabled,
  variant = 'solid',
}: {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'solid' | 'outline';
}) {
  const c = useTheme();
  const solid = variant === 'solid';
  const inactive = disabled || loading;
  return (
    <Pressable
      onPress={onPress}
      disabled={inactive}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: solid ? c.inverse : 'transparent',
          borderColor: c.inverse,
          opacity: inactive ? 0.4 : pressed ? 0.75 : 1,
        },
      ]}>
      {loading ? (
        <ActivityIndicator color={solid ? c.onInverse : c.text} />
      ) : (
        <Text style={[styles.buttonText, { color: solid ? c.onInverse : c.text }]}>{title}</Text>
      )}
    </Pressable>
  );
}

export function Card({ children }: { children: ReactNode }) {
  const c = useTheme();
  return <View style={[styles.card, { backgroundColor: c.surface, borderColor: c.border }]}>{children}</View>;
}

export function CopyButton({ text }: { text: string }) {
  const c = useTheme();
  const [copied, setCopied] = useState(false);
  return (
    <Pressable
      accessibilityRole="button"
      onPress={async () => {
        await Clipboard.setStringAsync(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      style={[styles.copy, { borderColor: c.border }]}>
      <Text style={[styles.copyText, { color: c.text }]}>{copied ? 'Copied' : 'Copy'}</Text>
    </Pressable>
  );
}

export function Notice({ children }: { children: ReactNode }) {
  const c = useTheme();
  return (
    <View style={[styles.notice, { borderColor: c.border }]}>
      <Text style={[styles.noticeText, { color: c.textSecondary }]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.lg, paddingBottom: 140 },
  column: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', gap: Spacing.md },
  brand: { fontSize: 13, fontWeight: '800', letterSpacing: 4 },
  title: { fontSize: 34, fontWeight: '800', letterSpacing: -0.8, marginTop: -Spacing.xs },
  subtitle: { fontSize: 16, lineHeight: 22, marginTop: -Spacing.sm, marginBottom: Spacing.sm },
  label: { fontSize: 12, fontWeight: '700', letterSpacing: 1.5, textTransform: 'uppercase', marginTop: Spacing.sm },
  body: { fontSize: 16, lineHeight: 24 },
  input: { minHeight: 120, borderWidth: 1, borderRadius: Radius.md, padding: Spacing.md, fontSize: 16, lineHeight: 22 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  chip: { borderWidth: 1, borderRadius: Radius.pill, paddingVertical: 8, paddingHorizontal: 14 },
  chipText: { fontSize: 14, fontWeight: '600' },
  button: { height: 54, borderRadius: Radius.pill, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', marginTop: Spacing.sm },
  buttonText: { fontSize: 16, fontWeight: '700', letterSpacing: 0.3 },
  card: { borderWidth: 1, borderRadius: Radius.lg, padding: Spacing.md + 4, gap: Spacing.sm },
  copy: { alignSelf: 'flex-start', borderWidth: 1, borderRadius: Radius.pill, paddingVertical: 6, paddingHorizontal: 14, marginTop: Spacing.xs },
  copyText: { fontSize: 13, fontWeight: '700' },
  notice: { borderWidth: 1, borderStyle: 'dashed', borderRadius: Radius.md, padding: Spacing.md },
  noticeText: { fontSize: 13, lineHeight: 19 },
});
