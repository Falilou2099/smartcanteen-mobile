import { StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing, typography } from '../theme';

type StatCardProps = {
  value: string;
  label: string;
  description?: string;
};

export function StatCard({ value, label, description }: StatCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
      {description ? <Text style={styles.description}>{description}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing[4],
    gap: spacing[1],
  },
  value: {
    ...typography.textStyles.title,
    fontSize: 22,
    lineHeight: 28,
  },
  label: {
    ...typography.textStyles.label,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  description: {
    ...typography.textStyles.body,
    color: colors.mutedText,
    fontSize: 13,
    lineHeight: 18,
  },
});
