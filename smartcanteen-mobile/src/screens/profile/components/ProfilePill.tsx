import { StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing, typography } from '../../../theme';

type ProfilePillTone = 'brand' | 'amber' | 'blue' | 'slate' | 'success' | 'danger';

type ProfilePillProps = {
  label: string;
  tone?: ProfilePillTone;
};

const toneStyles: Record<ProfilePillTone, { backgroundColor: string; color: string; borderColor: string }> = {
  brand: {
    backgroundColor: colors.brand[50],
    color: colors.brand[700],
    borderColor: colors.brand[100],
  },
  amber: {
    backgroundColor: colors.amber[50],
    color: colors.amber[500],
    borderColor: colors.amber[100],
  },
  blue: {
    backgroundColor: colors.blue[50],
    color: colors.blue[500],
    borderColor: colors.blue[100],
  },
  slate: {
    backgroundColor: colors.slate[50],
    color: colors.slate[700],
    borderColor: colors.slate[200],
  },
  success: {
    backgroundColor: colors.brand[50],
    color: colors.brand[700],
    borderColor: colors.brand[100],
  },
  danger: {
    backgroundColor: colors.red[50],
    color: colors.red[500],
    borderColor: colors.red[100],
  },
};

export function ProfilePill({ label, tone = 'slate' }: ProfilePillProps) {
  const palette = toneStyles[tone];

  return (
    <View
      style={[
        styles.pill,
        {
          backgroundColor: palette.backgroundColor,
          borderColor: palette.borderColor,
        },
      ]}
    >
      <Text style={[styles.label, { color: palette.color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    borderRadius: radii.pill,
    borderWidth: 1,
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[2],
  },
  label: {
    ...typography.textStyles.label,
    fontFamily: typography.fontFamilies.semibold,
  },
});
