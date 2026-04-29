// src/constants/theme.js
import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// ─── DARK MODE (Original Cavallery Brown/Gold palette) ───────────────────────
export const DARK_COLORS = {
  primary: '#c9a66b',
  primaryDark: '#a07840',
  primaryLight: '#d6c9b6',

  bg: '#1a1208',
  bgCard: '#2a1f12',
  bgCardLight: '#3a2e1e',
  bgOverlay: 'rgba(26,18,8,0.95)',

  text: '#f5efe6',
  textSecondary: '#d6c9b6',
  textMuted: '#9a8a75',
  textWhite: '#FFFFFF',

  border: '#3d3122',
  borderLight: 'rgba(201,166,107,0.15)',

  live: '#EF4444',
  accent: '#c9a66b',
  gold: '#c9a66b',
  gradStart: '#2D1800',
  gradEnd: '#1a1208',

  isDarkMode: true,
};

// ─── LIGHT MODE (Warm cream palette) ─────────────────────────────────────────
export const LIGHT_COLORS = {
  primary: '#a07840',
  primaryDark: '#7a5c28',
  primaryLight: '#d4a96a',

  bg: '#FAF6F0',
  bgCard: '#FFFFFF',
  bgCardLight: '#F4EDE2',
  bgOverlay: 'rgba(250,246,240,0.97)',

  text: '#2a1f12',
  textSecondary: '#4a3828',
  textMuted: '#8a7a6a',
  textWhite: '#FFFFFF',

  border: '#E8D9C4',
  borderLight: 'rgba(160,120,64,0.15)',

  live: '#DC2626',
  accent: '#a07840',
  gold: '#a07840',
  gradStart: '#F4EDE2',
  gradEnd: '#FAF6F0',

  isDarkMode: false,
};

// Legacy export for any unconverted components
export const COLORS = DARK_COLORS;

export const SPACING = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48,
};

export const FONTS = {
  black:    { fontWeight: '900' },
  bold:     { fontWeight: '700' },
  semibold: { fontWeight: '600' },
  medium:   { fontWeight: '500' },
  regular:  { fontWeight: '400' },
};

export const RADIUS = {
  xs: 4, sm: 6, md: 10, lg: 16, xl: 24, full: 999,
};

export const SIZES = { width, height };
