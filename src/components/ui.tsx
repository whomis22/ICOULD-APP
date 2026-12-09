import Ionicons from '@expo/vector-icons/Ionicons';
import * as Clipboard from 'expo-clipboard';
import { LinearGradient } from 'expo-linear-gradient';
import { useState, type ComponentProps, type ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MaxContentWidth, Radius, Spacing, Type } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type IconName = ComponentProps<typeof Ionicons>['name'];

export function Icon({ name, size = 22, color }: { name: IconName; size?: number; color?: string }) {
  const c = useTheme();
  return <Ionicons name={name} size={size} color={color ?? c.text} />;
}

/** The soft lavender page background with two faint light blooms, as in the mockups. */
export function Background({ children }: { children: ReactNode }) {
  const c = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <LinearGradient colors={[c.backgroundTop, c.backgroundBottom]} style={StyleSheet.absoluteFill} />
      <View pointerEvents="none" style={[styles.bloom, { top: -120, right: -140, backgroundColor: c.bloom, opacity: c.bloomOpacity }]} />
      <View pointerEvents="none" style={[styles.bloom, { bottom: -160, left: -160, backgroundColor: c.bloom, opacity: c.bloomOpacity * 0.75 }]} />
      {children}
    </View>
  );
}

/**
 * A scrolling page. Tab screens get the safe-area top inset; screens pushed on the stack
 * (inStack) sit under a transparent header with a back arrow.
 */
export function Screen({
  children,
  inStack = false,
  center = false,
  footer,
}: {
  children: ReactNode;
  inStack?: boolean;
  center?: boolean;
  footer?: ReactNode;
}) {
  return (
    <Background>
      <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1 }}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            styles.scroll,
            inStack && { paddingTop: 52 },
            center && { flexGrow: 1, justifyContent: 'center' },
          ]}>
          <View style={styles.column}>{children}</View>
        </ScrollView>
        {footer && <View style={[styles.column, styles.footer]}>{footer}</View>}
      </SafeAreaView>
    </Background>
  );
}

export function Title({ children, center, style }: { children: ReactNode; center?: boolean; style?: StyleProp<TextStyle> }) {
  const c = useTheme();
  return <Text style={[Type.title, { color: c.text }, center && { textAlign: 'center' }, style]}>{children}</Text>;
}

export function Subtitle({ children, center }: { children: ReactNode; center?: boolean }) {
  const c = useTheme();
  return <Text style={[Type.callout, { color: c.textSecondary, fontWeight: '400' }, center && { textAlign: 'center' }]}>{children}</Text>;
}

export function Label({ children }: { children: ReactNode }) {
  const c = useTheme();
  return <Text style={[Type.callout, { color: c.text, fontWeight: '600', marginTop: Spacing.sm }]}>{children}</Text>;
}

export function Body({ children, style, selectable }: { children: ReactNode; style?: StyleProp<TextStyle>; selectable?: boolean }) {
  const c = useTheme();
  return (
    <Text selectable={selectable} style={[Type.body, { color: c.text }, style]}>
      {children}
    </Text>
  );
}

export function Input(props: TextInputProps) {
  const c = useTheme();
  return (
    <TextInput
      placeholderTextColor={c.textSecondary}
      multiline
      textAlignVertical="top"
      {...props}
      style={[styles.input, { backgroundColor: c.surface, color: c.text, borderColor: c.border }, props.style]}
    />
  );
}

/** A white frosted card. */
export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const c = useTheme();
  return <View style={[styles.card, { backgroundColor: c.surface, borderColor: c.border }, style]}>{children}</View>;
}

/** Home grid tile: an icon above a two-line label. */
export function Tile({
  icon,
  label,
  onPress,
  selected,
}: {
  icon: IconName;
  label: string;
  onPress: () => void;
  /** Set (true or false) when the tile is a choice, as on onboarding screen 03. */
  selected?: boolean;
}) {
  const c = useTheme();
  const choice = selected !== undefined;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={choice ? 'checkbox' : 'button'}
      accessibilityState={choice ? { checked: selected } : undefined}
      accessibilityLabel={label.replace('\n', ' ')}
      style={({ pressed }) => [
        styles.tile,
        {
          backgroundColor: selected ? c.accentSoft : c.surface,
          borderColor: selected ? c.accent : c.border,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}>
      <Icon name={icon} size={30} color={selected ? c.onAccentSoft : undefined} />
      <Text style={[Type.callout, { color: selected ? c.onAccentSoft : c.text, textAlign: 'center' }]}>{label}</Text>
    </Pressable>
  );
}

type ButtonVariant = 'primary' | 'soft' | 'ghost';

/**
 * primary = black pill ("Continue →"), soft = lavender pill ("Generate ✦"), ghost = white pill.
 */
export function Button({
  title,
  onPress,
  loading,
  disabled,
  variant = 'primary',
  icon,
}: {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: ButtonVariant;
  icon?: IconName;
}) {
  const c = useTheme();
  const bg = variant === 'primary' ? c.inverse : variant === 'soft' ? c.accentSoft : c.surface;
  const fg = variant === 'primary' ? c.onInverse : variant === 'soft' ? c.onAccentSoft : c.text;
  const inactive = disabled || loading;
  return (
    <Pressable
      onPress={onPress}
      disabled={inactive}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!inactive, busy: !!loading }}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: bg, borderColor: variant === 'ghost' ? c.border : bg, opacity: inactive ? 0.45 : pressed ? 0.8 : 1 },
      ]}>
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <View style={styles.buttonInner}>
          <Text style={[styles.buttonText, { color: fg }]}>{title}</Text>
          {icon && <Ionicons name={icon} size={18} color={fg} />}
        </View>
      )}
    </Pressable>
  );
}

/** Small text button, e.g. "Restore purchases" or "Skip". */
export function TextButton({ title, onPress }: { title: string; onPress: () => void }) {
  const c = useTheme();
  return (
    <Pressable onPress={onPress} accessibilityRole="button" hitSlop={8} style={{ alignSelf: 'center', padding: Spacing.sm }}>
      <Text style={[Type.callout, { color: c.text, textDecorationLine: 'underline' }]}>{title}</Text>
    </Pressable>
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
            style={[styles.chip, { borderColor: on ? c.accentSoft : c.border, backgroundColor: on ? c.accentSoft : c.surface }]}>
            <Text style={[styles.chipText, { color: on ? c.onAccentSoft : c.text }]}>{o}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** A full-width option row with an icon and a radio mark (mockup screens 04, 09, 11, 15). */
export function OptionRow({
  icon,
  title,
  selected,
  onPress,
  showRadio = true,
  multi = false,
}: {
  icon?: IconName;
  title: string;
  selected?: boolean;
  onPress: () => void;
  showRadio?: boolean;
  /** Several rows can be picked at once (checkbox instead of radio). */
  multi?: boolean;
}) {
  const c = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={showRadio ? (multi ? 'checkbox' : 'radio') : 'button'}
      accessibilityState={showRadio ? { checked: !!selected } : undefined}
      style={({ pressed }) => [
        styles.option,
        {
          backgroundColor: selected ? c.accentSoft : c.surface,
          borderColor: selected ? c.accentSoft : c.border,
          opacity: pressed ? 0.85 : 1,
        },
      ]}>
      {icon && <Ionicons name={icon} size={20} color={selected ? c.onAccentSoft : c.text} />}
      <Text style={[Type.callout, { flex: 1, color: selected ? c.onAccentSoft : c.text }]}>{title}</Text>
      {showRadio ? (
        <Ionicons
          name={multi ? (selected ? 'checkmark-circle' : 'ellipse-outline') : selected ? 'radio-button-on' : 'radio-button-off'}
          size={20} color={selected ? c.accent : c.textSecondary} />
      ) : (
        <Ionicons name="chevron-forward" size={18} color={c.textSecondary} />
      )}
    </Pressable>
  );
}

export function IconButton({ icon, label, onPress }: { icon: IconName; label: string; onPress: () => void }) {
  const c = useTheme();
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} hitSlop={8} style={styles.iconButton}>
      <Ionicons name={icon} size={18} color={c.textSecondary} />
    </Pressable>
  );
}

export function CopyIcon({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <IconButton
      icon={copied ? 'checkmark' : 'copy-outline'}
      label={copied ? 'Copied' : 'Copy'}
      onPress={async () => {
        await Clipboard.setStringAsync(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
    />
  );
}

/** Small pill action, e.g. "Copy", "Edit", "Make shorter". */
export function Pill({ title, icon, onPress, disabled }: { title: string; icon?: IconName; onPress: () => void; disabled?: boolean }) {
  const c = useTheme();
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.pill,
        { backgroundColor: c.surfaceSolid, borderColor: c.border, opacity: disabled ? 0.45 : pressed ? 0.8 : 1 },
      ]}>
      {icon && <Ionicons name={icon} size={15} color={c.text} />}
      <Text style={[styles.pillText, { color: c.text }]}>{title}</Text>
    </Pressable>
  );
}

export function CopyPill({ text, title = 'Copy' }: { text: string; title?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Pill
      title={copied ? 'Copied' : title}
      icon={copied ? 'checkmark' : 'copy-outline'}
      onPress={async () => {
        await Clipboard.setStringAsync(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
    />
  );
}

export function Notice({ children }: { children: ReactNode }) {
  const c = useTheme();
  return (
    <View style={[styles.notice, { borderColor: c.border, backgroundColor: c.surface }]}>
      <Text style={[Type.caption, { color: c.textSecondary }]}>{children}</Text>
    </View>
  );
}

export function EmptyState({ icon, title, body }: { icon?: IconName; title: string; body: string }) {
  const c = useTheme();
  return (
    <View style={[styles.empty, { borderColor: c.border }]}>
      {icon && <Ionicons name={icon} size={26} color={c.accent} />}
      <Text style={[Type.headline, { color: c.text, textAlign: 'center' }]}>{title}</Text>
      <Text style={[Type.caption, { color: c.textSecondary, textAlign: 'center' }]}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bloom: { position: 'absolute', width: 360, height: 360, borderRadius: 180 },
  scroll: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.lg, paddingBottom: 120 },
  column: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', gap: Spacing.md },
  footer: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.md, gap: Spacing.sm },
  input: { minHeight: 110, borderWidth: 1, borderRadius: Radius.md, padding: Spacing.md, fontSize: 16, lineHeight: 22 },
  card: { borderWidth: 1, borderRadius: Radius.lg, padding: Spacing.md + 2, gap: Spacing.sm },
  tile: { flex: 1, aspectRatio: 1, borderWidth: 1, borderRadius: Radius.lg, alignItems: 'center', justifyContent: 'center', gap: Spacing.sm, padding: Spacing.md },
  button: { height: 54, borderRadius: Radius.pill, borderWidth: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.lg },
  buttonInner: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  buttonText: { fontSize: 16, fontWeight: '600' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  chip: { borderWidth: 1, borderRadius: Radius.pill, paddingVertical: 9, paddingHorizontal: 16 },
  chipText: { fontSize: 14, fontWeight: '500' },
  option: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, borderWidth: 1, borderRadius: Radius.md, paddingVertical: 14, paddingHorizontal: Spacing.md },
  iconButton: { padding: 6 },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1, borderRadius: Radius.pill, paddingVertical: 8, paddingHorizontal: 14 },
  pillText: { fontSize: 14, fontWeight: '500' },
  notice: { borderWidth: 1, borderRadius: Radius.md, padding: Spacing.md },
  empty: { borderWidth: 1, borderStyle: 'dashed', borderRadius: Radius.lg, paddingVertical: Spacing.xl, paddingHorizontal: Spacing.lg, gap: Spacing.sm, alignItems: 'center' },
});
