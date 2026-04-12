import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing, typography } from '../../../theme';
import { ProfilePill } from './ProfilePill';

type ProfileMenuTone = 'brand' | 'amber' | 'blue' | 'slate' | 'danger';

type ProfileMenuRowProps = {
  label: string;
  description?: string;
  badge?: string;
  glyph: string;
  tone?: ProfileMenuTone;
  destructive?: boolean;
  onPress: () => void;
};

const toneStyles: Record<ProfileMenuTone, { backgroundColor: string; color: string }> = {
  brand: {
    backgroundColor: colors.brand[50],
    color: colors.brand[700],
  },
  amber: {
    backgroundColor: colors.amber[50],
    color: colors.amber[500],
  },
  blue: {
    backgroundColor: colors.blue[50],
    color: colors.blue[500],
  },
  slate: {
    backgroundColor: colors.slate[100],
    color: colors.slate[700],
  },
  danger: {
    backgroundColor: colors.red[50],
    color: colors.red[500],
  },
};

export function ProfileMenuRow({
  label,
  description,
  badge,
  glyph,
  tone = 'slate',
  destructive = false,
  onPress,
}: ProfileMenuRowProps) {
  const palette = toneStyles[destructive ? 'danger' : tone];

  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.row}>
      <View style={[styles.iconWrap, { backgroundColor: palette.backgroundColor }]}>
        <Text style={[styles.iconGlyph, { color: palette.color }]}>{glyph}</Text>
      </View>
      <View style={styles.copy}>
        <Text style={[styles.label, destructive ? styles.destructiveLabel : null]}>{label}</Text>
        {description ? <Text style={styles.description}>{description}</Text> : null}
      </View>
      {badge ? <ProfilePill label={badge} tone={tone === 'amber' ? 'amber' : 'slate'} /> : null}
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[4],
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconGlyph: {
    ...typography.textStyles.subtitle,
    fontFamily: typography.fontFamilies.heading,
    lineHeight: 18,
  },
  copy: {
    flex: 1,
    gap: spacing[1],
  },
  label: {
    ...typography.textStyles.subtitle,
    fontFamily: typography.fontFamilies.medium,
    color: colors.text,
  },
  destructiveLabel: {
    color: colors.red[500],
  },
  description: {
    ...typography.textStyles.label,
    color: colors.mutedText,
  },
  chevron: {
    ...typography.textStyles.subtitle,
    color: colors.mutedText,
  },
});
