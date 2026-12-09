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

import { MaxContentWidth, Radius, Spacing, Type } from '@/constants/theme';
import { Wordmark } from '@/components/wordmark';
import { useTheme } from '@/hooks/use-theme';

export function Screen({
  title,
  subtitle,
  inStack = false,
  children,
}: {
  title: string;
  subtitle?: string;
  /** True for screens pushed on top of the tabs: the native header handles the top inset and back button. */
  inStack?: boolean;
  children: ReactNode;
}) {
  const c = useTheme();
  return (
    <SafeAreaView edges={inStack ? [] : ['top']} style={{ flex: 1, backgroundColor: c.background }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.scroll, inStack && { paddingTop: Spacing.sm }]}
        contentInsetAdjustmentBehavior="automatic">
        <View style={styles.column}>
          {!inStack && <Wordmark size={18} />}
          <Text style={[styles.title, { color: c.text }]}>{title}</Text>
          {!!subtitle && <Text style={[styles.subtitle, { color: c.textSecondary }]}>{subtitle}</Text>}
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
              { borderColor: on ? c.accent : c.border, backgroundColor: on ? c.accent : 'transparent' },
            ]}>
            <Text style={[styles.chipText, { color: on ? c.onAccent : c.text }]}>{o}</Text>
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
          backgroundColor: solid ? c.accent : 'transparent',
          borderColor: solid ? c.accent : c.border,
          opacity: inactive ? 0.4 : pressed ? 0.75 : 1,
        },
      ]}>
      {loading ? (
        <ActivityIndicator color={solid ? c.onAccent : c.accent} />
      ) : (
        <Text style={[styles.buttonText, { color: solid ? c.onAccent : c.text }]}>{title}</Text>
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

/** A tappable row: title, optional description, and a chevron. */
export function ListRow({
  title,
  description,
  onPress,
  accessory,
}: {
  title: string;
  description?: string;
  onPress?: () => void;
  accessory?: ReactNode;
}) {
  const c = useTheme();
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: c.surface, borderColor: c.border, opacity: pressed ? 0.75 : 1 },
      ]}>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[styles.rowTitle, { color: c.text }]}>{title}</Text>
        {!!description && <Text style={[styles.rowDescription, { color: c.textSecondary }]}>{description}</Text>}
      </View>
      {accessory ?? (onPress ? <Text style={[styles.chevron, { color: c.textSecondary }]}>›</Text> : null)}
    </Pressable>
  );
}

/** A segmented control for a small set of options, e.g. Dark / Light / System. */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  labels,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  labels?: Partial<Record<T, string>>;
}) {
  const c = useTheme();
  return (
    <View accessibilityRole="radiogroup" style={[styles.segmented, { backgroundColor: c.surface, borderColor: c.border }]}>
      {options.map((o) => {
        const on = o === value;
        return (
          <Pressable
            key={o}
            onPress={() => onChange(o)}
            accessibilityRole="radio"
            accessibilityState={{ checked: on }}
            style={[styles.segment, on && { backgroundColor: c.accent }]}>
            <Text style={[styles.segmentText, { color: on ? c.onAccent : c.text }]}>{labels?.[o] ?? o}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  const c = useTheme();
  return (
    <View style={[styles.empty, { borderColor: c.border }]}>
      <Text style={[styles.rowTitle, { color: c.text, textAlign: 'center' }]}>{title}</Text>
      <Text style={[styles.rowDescription, { color: c.textSecondary, textAlign: 'center' }]}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.lg, paddingBottom: 140 },
  column: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', gap: Spacing.md },
  title: { ...Type.display, marginTop: Spacing.sm },
  subtitle: { ...Type.body, marginTop: -Spacing.sm, marginBottom: Spacing.sm },
  label: { ...Type.overline, marginTop: Spacing.sm },
  body: { ...Type.body },
  input: { minHeight: 120, borderWidth: 1, borderRadius: Radius.md, padding: Spacing.md, fontSize: 16, lineHeight: 22 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  chip: { borderWidth: 1, borderRadius: Radius.pill, paddingVertical: 8, paddingHorizontal: 14 },
  chipText: { fontSize: 14, fontWeight: '500' },
  button: { height: 54, borderRadius: Radius.pill, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', marginTop: Spacing.sm },
  buttonText: { fontSize: 16, fontWeight: '600' },
  card: { borderWidth: 1, borderRadius: Radius.lg, padding: Spacing.md + 4, gap: Spacing.sm },
  copy: { alignSelf: 'flex-start', borderWidth: 1, borderRadius: Radius.pill, paddingVertical: 6, paddingHorizontal: 14, marginTop: Spacing.xs },
  copyText: { fontSize: 13, fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, borderWidth: 1, borderRadius: Radius.md, paddingVertical: 14, paddingHorizontal: Spacing.md },
  rowTitle: { ...Type.headline },
  rowDescription: { ...Type.caption },
  chevron: { fontSize: 24, lineHeight: 24, fontWeight: '300' },
  segmented: { flexDirection: 'row', borderWidth: 1, borderRadius: Radius.pill, padding: 4, gap: 4 },
  segment: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: Radius.pill },
  segmentText: { fontSize: 14, fontWeight: '500' },
  empty: { borderWidth: 1, borderStyle: 'dashed', borderRadius: Radius.lg, paddingVertical: Spacing.xl, paddingHorizontal: Spacing.lg, gap: Spacing.xs, alignItems: 'center' },
  notice: { borderWidth: 1, borderStyle: 'dashed', borderRadius: Radius.md, padding: Spacing.md },
  noticeText: { fontSize: 13, lineHeight: 19 },
});
