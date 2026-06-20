/**
 * Lingua Design System — Typography Tokens
 *
 * Matches the typography scale defined in the design spec:
 *   H1  | Page/Screen Title  | 32px | Bold     | lh 1.2
 *   H2  | Section Title      | 24px | SemiBold | lh 1.3
 *   H3  | Card/Module Title  | 20px | SemiBold | lh 1.3
 *   H4  | Subheading         | 16px | Medium   | lh 1.4
 *   BL  | Body Large         | 16px | Regular  | lh 1.6
 *   BM  | Body Medium        | 14px | Regular  | lh 1.6
 *   BS  | Body Small         | 13px | Regular  | lh 1.6
 *   CAP | Caption            | 11px | Regular  | lh 1.4
 */

/** Font family names registered via expo-font */
export const FontFamily = {
  regular: "Poppins-Regular",
  medium: "Poppins-Medium",
  semiBold: "Poppins-SemiBold",
  bold: "Poppins-Bold",
} as const;

export type FontFamilyKey = keyof typeof FontFamily;

/** Font size scale (in px — React Native uses unitless numbers) */
export const FontSize = {
  h1: 32,
  h2: 24,
  h3: 20,
  h4: 16,
  bodyLg: 16,
  bodyMd: 14,
  bodySm: 13,
  caption: 11,
} as const;

export type FontSizeKey = keyof typeof FontSize;

/** Line height multipliers */
export const LineHeight = {
  h1: 1.2,
  h2: 1.3,
  h3: 1.3,
  h4: 1.4,
  bodyLg: 1.6,
  bodyMd: 1.6,
  bodySm: 1.6,
  caption: 1.4,
} as const;

/** Font weight strings for StyleSheet usage */
export const FontWeight = {
  regular: "400",
  medium: "500",
  semiBold: "600",
  bold: "700",
} as const;

/**
 * Pre-composed text style objects.
 * Use with StyleSheet.create() or spread into style props.
 */
export const TextStyles = {
  h1: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.h1,
    lineHeight: FontSize.h1 * LineHeight.h1,
    fontWeight: FontWeight.bold,
  },
  h2: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.h2,
    lineHeight: FontSize.h2 * LineHeight.h2,
    fontWeight: FontWeight.semiBold,
  },
  h3: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.h3,
    lineHeight: FontSize.h3 * LineHeight.h3,
    fontWeight: FontWeight.semiBold,
  },
  h4: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.h4,
    lineHeight: FontSize.h4 * LineHeight.h4,
    fontWeight: FontWeight.medium,
  },
  bodyLg: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.bodyLg,
    lineHeight: FontSize.bodyLg * LineHeight.bodyLg,
    fontWeight: FontWeight.regular,
  },
  bodyMd: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.bodyMd,
    lineHeight: FontSize.bodyMd * LineHeight.bodyMd,
    fontWeight: FontWeight.regular,
  },
  bodySm: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.bodySm,
    lineHeight: FontSize.bodySm * LineHeight.bodySm,
    fontWeight: FontWeight.regular,
  },
  caption: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.caption,
    lineHeight: FontSize.caption * LineHeight.caption,
    fontWeight: FontWeight.regular,
  },
} as const;
