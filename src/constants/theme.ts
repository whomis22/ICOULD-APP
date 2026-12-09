/**
 * I COULD design tokens.
 * Black, white, charcoal and silver, with electric blue used sparingly for
 * AI activity, selected states and the most important action on a screen.
 */
import '@/global.css';

import { Platform } from 'react-native';

/** Brand palette from the product brief. Use the semantic Colors below in components. */
export const Brand = {
  black: '#090909',
  softWhite: '#F8F8F7',
  charcoal: '#202124',
  slate: '#777B82',
  silver: '#C9CDD2',
  electricBlue: '#668CFF',
} as const;

export const Colors = {
  dark: {
    background: Brand.black,
    surface: Brand.charcoal,
    surfaceRaised: '#2A2B2F',
    border: 'rgba(201, 205, 210, 0.16)',
    text: Brand.softWhite,
    // Slate on black passes WCAG AA (4.5:1) for body text.
    textSecondary: Brand.slate,
    inverse: Brand.softWhite,
    onInverse: Brand.black,
    accent: Brand.electricBlue,
    onAccent: Brand.black,
    accentSoft: 'rgba(102, 140, 255, 0.16)',
    danger: '#FF6B6B',
  },
  light: {
    background: Brand.softWhite,
    surface: '#FFFFFF',
    surfaceRaised: '#FFFFFF',
    border: Brand.silver,
    text: Brand.black,
    // Slate is slightly too light on soft white for small text, so light mode uses a deeper grey.
    textSecondary: '#5C6066',
    inverse: Brand.black,
    onInverse: Brand.softWhite,
    accent: Brand.electricBlue,
    onAccent: Brand.black,
    accentSoft: 'rgba(102, 140, 255, 0.14)',
    danger: '#C62828',
  },
} as const;

export type Scheme = keyof typeof Colors;
export type Palette = (typeof Colors)[Scheme];

export const Fonts = Platform.select({
  // System font on iOS is SF Pro.
  ios: { sans: 'system-ui', mono: 'ui-monospace' },
  web: { sans: 'var(--font-display)', mono: 'var(--font-mono)' },
  default: { sans: 'normal', mono: 'monospace' },
});

export const Type = {
  display: { fontSize: 34, lineHeight: 40, fontWeight: '700', letterSpacing: -0.6 },
  title: { fontSize: 24, lineHeight: 30, fontWeight: '600', letterSpacing: -0.3 },
  headline: { fontSize: 17, lineHeight: 22, fontWeight: '600' },
  body: { fontSize: 16, lineHeight: 24, fontWeight: '400' },
  callout: { fontSize: 15, lineHeight: 20, fontWeight: '500' },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: '400' },
  overline: { fontSize: 12, lineHeight: 16, fontWeight: '600', letterSpacing: 1.2, textTransform: 'uppercase' },
} as const;

export const Spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;
export const Radius = { sm: 8, md: 14, lg: 20, pill: 999 } as const;
export const MaxContentWidth = 640;
