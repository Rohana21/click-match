export const theme = {
  colors: {
    primary: '#16A34A',
    primaryDark: '#0C3B2E',
    accent: '#22C55E',
    background: '#0B1020',
    surface: '#121826',
    text: '#FFFFFF',
    mutedText: '#9CA3AF',
    border: '#1F2937',
    white: '#FFFFFF',
    gray: '#374151',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
  },
  radii: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
  },
} as const;

export type Theme = typeof theme;

