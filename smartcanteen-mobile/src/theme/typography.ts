import type { TextStyle } from 'react-native';

import { colors } from './colors';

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
    color: colors.text,
  } satisfies TextStyle,
  subtitle: {
    fontFamily: fontFamilies.medium,
    fontSize: 16,
    lineHeight: 22,
    color: colors.mutedText,
  } satisfies TextStyle,
  body: {
    fontFamily: fontFamilies.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.text,
  } satisfies TextStyle,
  label: {
    fontFamily: fontFamilies.medium,
    fontSize: 12,
    lineHeight: 16,
    color: colors.mutedText,
  } satisfies TextStyle,
} as const;

export const typography = {
  fontFamilies,
  textStyles,
} as const;
