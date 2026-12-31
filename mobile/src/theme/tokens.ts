export const palette = {
  light: {
    background: '#F4F7F1',
    surface: '#FFFFFF',
    surfaceMuted: '#EAF1E6',
    primary: '#2F6B45',
    primaryStrong: '#205236',
    onPrimary: '#FFFFFF',
    text: '#183126',
    textMuted: '#66766D',
    border: '#D7E2D8',
    accent: '#DDEBDD',
    warning: '#FFF3D8',
  },
  dark: {
    background: '#101B14',
    surface: '#18271E',
    surfaceMuted: '#223629',
    primary: '#78B98C',
    primaryStrong: '#9BD1AA',
    onPrimary: '#102016',
    text: '#EDF5EF',
    textMuted: '#AABCAF',
    border: '#34483A',
    accent: '#294333',
    warning: '#493E21',
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radii = {
  sm: 12,
  md: 18,
  lg: 24,
  pill: 999,
} as const;
