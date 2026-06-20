/**
 * Lingua Design System — Spacing Tokens
 *
 * Use these in StyleSheet / inline styles for consistent spacing.
 * The same scale is reflected in global.css via CSS custom properties.
 */

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  "2xl": 48,
} as const;

export type SpacingKey = keyof typeof Spacing;

/**
 * Border radius scale
 */
export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  full: 9999,
} as const;

export type BorderRadiusKey = keyof typeof BorderRadius;
