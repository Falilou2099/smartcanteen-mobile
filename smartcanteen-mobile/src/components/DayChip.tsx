import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { ReservationDay } from '../types';
import { colors, radii, spacing, typography } from '../theme';

type DayChipProps = {
  day: ReservationDay;
  selected?: boolean;
  onPress?: () => void;
};

export function DayChip({ day, selected = false, onPress }: DayChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      testID={`day-chip-${day.id}`}
      style={[styles.chip, selected && styles.chipSelected]}
    >
      <Text style={[styles.weekday, selected && styles.textSelected]}>{day.shortWeekdayLabel}</Text>
      <Text style={[styles.dayNumber, selected && styles.textSelected]}>{day.dayOfMonth}</Text>
      <Text style={[styles.meta, selected && styles.metaSelected]}>{day.availabilityLabel}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minWidth: 74,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[3],
    alignItems: 'center',
    gap: spacing[1],
  },
  chipSelected: {
    borderColor: colors.brand[600],
    backgroundColor: colors.brand[600],
  },
  weekday: {
    ...typography.textStyles.label,
    textTransform: 'uppercase',
    color: colors.mutedText,
  },
  dayNumber: {
    ...typography.textStyles.subtitle,
    fontFamily: typography.fontFamilies.heading,
    color: colors.text,
  },
  meta: {
    ...typography.textStyles.label,
    color: colors.brand[700],
    textAlign: 'center',
  },
  textSelected: {
    color: colors.surface,
  },
  metaSelected: {
    color: colors.brand[100],
  },
});
