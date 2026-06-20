/**
 * Lingua Design System — Theme Index
 *
 * Single import point for all design tokens.
 *
 * Usage:
 *   import { Colors, FontFamily, FontSize, Spacing, BorderRadius } from "@/theme";
 */

export { Colors } from "./colors";
export type { ColorKey } from "./colors";

export {
  FontFamily,
  FontSize,
  LineHeight,
  FontWeight,
  TextStyles,
} from "./typography";
export type { FontFamilyKey, FontSizeKey } from "./typography";

export { Spacing, BorderRadius } from "./spacing";
export type { SpacingKey, BorderRadiusKey } from "./spacing";
