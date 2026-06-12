export const COLORS = {
  primary: '#00875A', // Trustworthy forest green / tax growth
  primaryLight: '#E3FCEF',
  secondary: '#0747A6', // Professional deep blue
  accent: '#FFAB00', // Warning/highlight gold
  background: '#F4F5F7', // Crisp, clean grey-white
  surface: '#FFFFFF', // Clean white card background
  text: '#172B4D', // Deep charcoal for readability
  textSecondary: '#5E6C84', // Slate grey for subtext
  border: '#DFE1E6', // Light grey borders
  success: '#36B37E', // Good tax status / refund
  error: '#FF5630', // Alert / tax due
  white: '#FFFFFF',
  shadowColor: '#091E42',
  
  // Premium Dark Mode elements if needed
  darkBackground: '#0B132B',
  darkSurface: '#1C2541',
  darkText: '#F4F5F7',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const TYPOGRAPHY = {
  h1: {
    fontSize: 28,
    fontWeight: 'bold' as const,
    lineHeight: 34,
  },
  h2: {
    fontSize: 22,
    fontWeight: 'bold' as const,
    lineHeight: 28,
  },
  h3: {
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  body: {
    fontSize: 15,
    fontWeight: 'normal' as const,
    lineHeight: 20,
  },
  bodySm: {
    fontSize: 13,
    fontWeight: 'normal' as const,
    lineHeight: 18,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
  },
  caption: {
    fontSize: 12,
    fontWeight: '500' as const,
  },
};

export const SHADOWS = {
  light: {
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  premium: {
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};
