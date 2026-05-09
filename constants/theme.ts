import { Platform } from 'react-native';

export const COLORS = {
  primary: '#085e3a', // Deep Green from the image
  primaryLight: '#eefcf5', // Very light green background
  background: '#ffffff', // Clean white background
  surface: '#ffffff', // White cards
  text: '#1e293b', // Dark text
  textSecondary: '#64748b', // Gray text
  success: '#22c55e', // Green for positive changes
  danger: '#ef4444', // Red for errors/negative changes
  border: '#f1f5f9', // Very light border for cards
  gold: '#f59e0b', // Gold accent
  goldLight: '#fef9c3', // Light gold background
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
});
