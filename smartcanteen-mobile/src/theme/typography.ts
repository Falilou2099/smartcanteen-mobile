import type { TextStyle } from 'react-native';

const fontFamilies = {
  body: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  heading: 'Sora_600SemiBold',
} as const;

const textStyles = {
  title: {
    fontFamily: fontFamilies.heading,
    fontSize: 28,
    lineHeight: 34,
    color: '#132014',
  } satisfies TextStyle,
  subtitle: {
    fontFamily: fontFamilies.medium,
    fontSize: 16,
    lineHeight: 22,
    color: '#5C6D5F',
  } satisfies TextStyle,
  body: {
    fontFamily: fontFamilies.body,
    fontSize: 15,
    lineHeight: 22,
    color: '#132014',
  } satisfies TextStyle,
  label: {
    fontFamily: fontFamilies.medium,
    fontSize: 12,
    lineHeight: 16,
    color: '#5C6D5F',
  } satisfies TextStyle,
} as const;

export const typography = {
  fontFamilies,
  textStyles,
} as const;
