import { useAppTheme } from '@/theme/theme-provider';

/** The colour palette for the current light/dark scheme. */
export function useTheme() {
  return useAppTheme().colors;
}
