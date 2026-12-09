/**
 * I COULD design tokens, taken from the product mockups:
 * soft lavender backgrounds, white frosted cards, a purple accent,
 * black pill buttons for the main action and a serif wordmark.
 */
import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    /** Top and bottom of the page gradient. */
    backgroundTop: '#F8F2FE',
    backgroundBottom: '#E9DDF8',
    background: '#F3EBFC',
    surface: 'rgba(255, 255, 255, 0.78)',
    surfaceSolid: '#FFFFFF',
    border: '#E2D5F4',
    text: '#17131F',
    textSecondary: '#6B6080',
    /** Black pill buttons ("Continue", "Let's get started"). */
    inverse: '#17131F',
    onInverse: '#FFFFFF',
    /** Purple for icons, selected tabs and the sparkle. */
    accent: '#8B6FDB',
    /** Lavender fills for selected chips and soft buttons ("Generate"). */
    accentSoft: '#DCCDF7',
    onAccentSoft: '#2F2357',
    danger: '#B42318',
    bloom: '#FFFFFF',
    bloomOpacity: 0.45,
  },
  /** Dark mode is a black-and-white version of the same design. */
  dark: {
    backgroundTop: '#0E0E0E',
    backgroundBottom: '#000000',
    background: '#000000',
    surface: 'rgba(255, 255, 255, 0.07)',
    surfaceSolid: '#161616',
    border: 'rgba(255, 255, 255, 0.14)',
    text: '#FFFFFF',
    textSecondary: '#A3A3A3',
    inverse: '#FFFFFF',
    onInverse: '#000000',
    accent: '#FFFFFF',
    accentSoft: '#2B2B2B',
    onAccentSoft: '#FFFFFF',
    danger: '#FF6B6B',
    bloom: '#FFFFFF',
    bloomOpacity: 0.04,
  },
} as const;

export type Scheme = keyof typeof Colors;
export type Palette = (typeof Colors)[Scheme];

export const Fonts = {
  /** Serif used only for the I COULD. wordmark. */
  wordmark: 'PlayfairDisplay_600SemiBold',
  sans: Platform.select({ ios: 'system-ui', web: 'var(--font-display)', default: 'normal' }),
};

export const Type = {
  display: { fontSize: 30, lineHeight: 36, fontWeight: '700', letterSpacing: -0.4 },
  title: { fontSize: 22, lineHeight: 28, fontWeight: '600', letterSpacing: -0.2 },
  headline: { fontSize: 16, lineHeight: 21, fontWeight: '600' },
  body: { fontSize: 16, lineHeight: 23, fontWeight: '400' },
  callout: { fontSize: 15, lineHeight: 20, fontWeight: '500' },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: '400' },
} as const;

export const Spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;
export const Radius = { sm: 10, md: 16, lg: 22, pill: 999 } as const;
export const MaxContentWidth = 560;
