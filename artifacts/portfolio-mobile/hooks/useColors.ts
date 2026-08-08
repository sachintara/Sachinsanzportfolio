import colors from '@/constants/colors';
import { useTheme } from '@/contexts/ThemeContext';

/**
 * Returns the design tokens for the current color scheme.
 *
 * Reads from ThemeContext so manual toggles and AsyncStorage-persisted
 * preferences are respected in addition to the OS-level setting.
 */
export function useColors() {
  const { isDark } = useTheme();
  const palette = isDark ? colors.dark : colors.light;
  return { ...palette, radius: colors.radius };
}
