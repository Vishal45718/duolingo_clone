/**
 * Lingua Design System — Color Tokens
 *
 * Exact hex values from the design system spec.
 * Use these in StyleSheet / inline styles where NativeWind classes
 * cannot reach (e.g. Animated.View, shadow props, Platform-specific code).
 */

export const Colors = {
  // ── Primary Brand ─────────────────────────────────────────
  primary: "#6C4EF5",        // Lingua Purple
  primaryDeep: "#5B3BF6",    // Lingua Deep Purple
  primaryBlue: "#4D8BFF",    // Lingua Blue
  primaryGreen: "#21C16B",   // Lingua Green

  // ── Semantic ──────────────────────────────────────────────
  success: "#21C16B",
  warning: "#FFC800",
  streak: "#FF8A00",
  error: "#FF4D4F",
  info: "#4D8BFF",

  // ── Neutrals ──────────────────────────────────────────────
  textPrimary: "#0D132B",
  textSecondary: "#6B7280",
  border: "#E5E7EB",
  surface: "#F6F7FB",
  background: "#FFFFFF",

  // ── Common ────────────────────────────────────────────────
  white: "#FFFFFF",
  black: "#000000",
  transparent: "transparent",
} as const;

export type ColorKey = keyof typeof Colors;
