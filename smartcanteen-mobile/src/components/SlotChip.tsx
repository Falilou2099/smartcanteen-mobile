import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { ReservationSlot } from '../types';
import { colors, radii, spacing, typography } from '../theme';

type SlotChipProps = {
  slot: ReservationSlot;
  selected?: boolean;
  onPress?: () => void;
};

export function SlotChip({ slot, selected = false, onPress }: SlotChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      testID={`slot-chip-${slot.id}`}
      style={[styles.chip, selected && styles.selected]}
    >
      <Text style={[styles.label, selected && styles.selectedLabel]}>{slot.label}</Text>
      <Text
        style={[
          styles.meta,
          slot.lowAvailability && styles.metaWarning,
          selected && styles.selectedMeta,
        ]}
      >
        {slot.availabilityText}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flex: 1,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing[3],
    alignItems: 'center',
    gap: spacing[1],
  },
  selected: {
    borderColor: colors.brand[600],
    backgroundColor: colors.brand[50],
  },
  label: {
    ...typography.textStyles.subtitle,
    color: colors.text,
    fontSize: 15,
  },
  selectedLabel: {
    color: colors.brand[700],
  },
  meta: {
    ...typography.textStyles.label,
    color: colors.mutedText,
    textAlign: 'center',
  },
  metaWarning: {
    color: colors.amber[500],
  },
  selectedMeta: {
    color: colors.brand[700],
  },
});
