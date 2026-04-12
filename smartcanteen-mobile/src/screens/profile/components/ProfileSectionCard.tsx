import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radii, shadows, spacing, typography } from '../../../theme';

type ProfileSectionCardProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

export function ProfileSectionCard({ title, description, children }: ProfileSectionCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {description ? <Text style={styles.description}>{description}</Text> : null}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing[4],
    gap: spacing[3],
    ...shadows.sm,
  },
  header: {
    gap: spacing[1],
  },
  title: {
    ...typography.textStyles.subtitle,
    fontFamily: typography.fontFamilies.heading,
    color: colors.text,
  },
  description: {
    ...typography.textStyles.body,
    color: colors.mutedText,
    fontSize: 14,
    lineHeight: 20,
  },
});
