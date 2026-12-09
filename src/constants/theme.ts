/**
 * I COULD design tokens. Strictly black and white: every colour is a shade of grey.
 */
import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#000000',
    textSecondary: '#6B6B6B',
    background: '#FFFFFF',
    surface: '#F4F4F4',
    border: '#E2E2E2',
    inverse: '#000000',
    onInverse: '#FFFFFF',
  },
  dark: {
    text: '#FFFFFF',
    textSecondary: '#9A9A9A',
    background: '#000000',
    surface: '#141414',
    border: '#2A2A2A',
    inverse: '#FFFFFF',
    onInverse: '#000000',
  },
} as const;

export type Palette = (typeof Colors)['light'] | (typeof Colors)['dark'];

export const Fonts = Platform.select({
  ios: { sans: 'system-ui', mono: 'ui-monospace' },
  web: { sans: 'var(--font-display)', mono: 'var(--font-mono)' },
  default: { sans: 'normal', mono: 'monospace' },
});

export const Spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;
export const Radius = { sm: 10, md: 16, lg: 24, pill: 999 } as const;
export const MaxContentWidth = 640;
