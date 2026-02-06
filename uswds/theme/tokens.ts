/**
 * USWDS Design Tokens → React Native Theme
 * Maps U.S. Web Design System tokens to RN-friendly values.
 * @see https://designsystem.digital.gov/design-tokens/
 */

// Base: 8px → RN uses density-independent pixels; 1 unit ≈ 8px
const BASE_UNIT = 8;

/** Spacing: USWDS units() — multiples of 8px */
export const spacing = {
  0: 0,
  '05': 4,   // 0.5
  1: 8,
  '105': 12, // 1.5
  2: 16,
  '205': 20,
  3: 24,
  4: 32,
  5: 40,
  6: 48,
  7: 56,
  8: 64,
  9: 72,
  10: 80,
  15: 120,
  card: 160,
  'card-lg': 240,
  mobile: 320,
  'mobile-lg': 480,
  tablet: 640,
  'tablet-lg': 880,
  desktop: 1024,
  'desktop-lg': 1200,
  widescreen: 1400,
} as const;

export type SpacingKey = keyof typeof spacing;

/** Resolve spacing token to number (px). */
export function units(key: SpacingKey | number): number {
  if (typeof key === 'number') return key * BASE_UNIT;
  return spacing[key] ?? BASE_UNIT;
}

// --- Theme color tokens (USWDS theme-tokens, hex values) ---
export const colors = {
  // Base (neutral/gray)
  'base-lightest': '#f0f0f0',
  'base-lighter': '#dfe1e2',
  'base-light': '#a9aeb1',
  base: '#71767a',
  'base-dark': '#565c65',
  'base-darker': '#3d4551',
  'base-darkest': '#1b1b1b',
  ink: '#1b1b1b',
  white: '#ffffff',
  black: '#000000',

  // Primary (blue)
  'primary-lighter': '#d9e8f6',
  'primary-light': '#73b3e7',
  primary: '#005ea2',
  'primary-vivid': '#0050d8',
  'primary-dark': '#1a4480',
  'primary-darker': '#162e51',

  // Secondary (red)
  'secondary-lighter': '#f3e1e4',
  'secondary-light': '#f2938c',
  secondary: '#d83933',
  'secondary-vivid': '#e41d3d',
  'secondary-dark': '#b50909',
  'secondary-darker': '#8b0a03',

  // Accent cool (cyan/teal)
  'accent-cool-lighter': '#e1f3f8',
  'accent-cool-light': '#97d4ea',
  'accent-cool': '#00bde3',
  'accent-cool-dark': '#28a0cb',
  'accent-cool-darker': '#07648d',

  // Accent warm (orange)
  'accent-warm-lighter': '#f2e4d4',
  'accent-warm-light': '#ffbc78',
  'accent-warm': '#fa9441',
  'accent-warm-dark': '#c05600',
  'accent-warm-darker': '#775540',

  // State (semantic)
  'success-lighter': '#ecf3ec',
  'success-light': '#4d8055',
  success: '#008817',
  'success-dark': '#216e1f',
  'warning-lighter': '#faf3d1',
  'warning-light': '#e6c74c',
  warning: '#ffbe2e',
  'warning-dark': '#936f38',
  'error-lighter': '#f8dfe2',
  'error-light': '#f45d79',
  error: '#e41d3d',
  'error-dark': '#b21d38',
  'info-lighter': '#e1f3f8',
  'info-light': '#97d4ea',
  info: '#00bde3',
  'info-dark': '#07648d',
  disabled: '#c9c9c9',
} as const;

export type ColorKey = keyof typeof colors;

/** Border radius (USWDS uses small values) */
export const radius = {
  0: 0,
  '05': 2,
  1: 4,
  2: 8,
  'card': 8,
  'card-lg': 16,
  pill: 9999,
} as const;

/** Typography: font sizes (approximate USWDS size scale) */
export const fontSizes = {
  '3xs': 10,
  '2xs': 11,
  xs: 12,
  sm: 14,
  md: 15,
  lg: 17,
  xl: 20,
  '2xl': 24,
  '3xl': 28,
  '4xl': 36,
  '5xl': 40,
  ui: {
    micro: 10,
    tiny: 11,
    small: 12,
    medium: 14,
    large: 15,
    xl: 17,
  },
  body: 15,
  heading: 20,
} as const;

/** Line heights (multipliers / absolute for RN) */
export const lineHeights = {
  '3xs': 14,
  '2xs': 16,
  xs: 18,
  sm: 20,
  md: 22,
  lg: 24,
  xl: 28,
  '2xl': 32,
  '3xl': 36,
  '4xl': 40,
  '5xl': 48,
  body: 22,
  heading: 28,
} as const;

/** Font weights */
export const fontWeights = {
  normal: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

/** Z-index scale (USWDS z-index tokens) */
export const zIndex = {
  base: 0,
  dropdown: 100,
  sticky: 200,
  overlay: 300,
  modal: 400,
  popup: 500,
  toast: 600,
} as const;

/** Shadow (elevation for Android, shadow* for iOS) — USWDS shadow tokens */
export const shadow = {
  none: { elevation: 0, shadowOpacity: 0 },
  '1': { elevation: 1, shadowOpacity: 0.08, shadowRadius: 2, shadowOffset: { width: 0, height: 1 } },
  '2': { elevation: 2, shadowOpacity: 0.1, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
  '3': { elevation: 4, shadowOpacity: 0.12, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
  '4': { elevation: 8, shadowOpacity: 0.14, shadowRadius: 12, shadowOffset: { width: 0, height: 6 } },
} as const;

/** Opacity tokens */
export const opacity = {
  0: 0,
  '10': 0.1,
  '20': 0.2,
  '30': 0.3,
  '40': 0.4,
  '50': 0.5,
  '60': 0.6,
  '70': 0.7,
  '80': 0.8,
  '90': 0.9,
  100: 1,
} as const;

/** Full theme object for context / overrides */
export const theme = {
  spacing,
  units,
  colors,
  radius,
  fontSizes,
  lineHeights,
  fontWeights,
  zIndex,
  shadow,
  opacity,
  baseUnit: BASE_UNIT,
} as const;

export type USWDSTheme = typeof theme;
