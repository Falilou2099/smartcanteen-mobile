import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { MealOption } from '../types';
import { colors, radii, spacing, typography } from '../theme';

type MealOptionCardProps = {
  meal: MealOption;
  selected?: boolean;
  onPress?: () => void;
};

const tagToneStyles = {
  neutral: { backgroundColor: colors.slate[100], color: colors.slate[600] },
  success: { backgroundColor: colors.brand[50], color: colors.brand[700] },
  warning: { backgroundColor: colors.amber[50], color: colors.amber[500] },
  info: { backgroundColor: colors.blue[50], color: colors.blue[500] },
} as const;

export function MealOptionCard({ meal, selected = false, onPress }: MealOptionCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      testID={`meal-option-${meal.id}`}
      style={[styles.card, selected && styles.cardSelected]}
    >
      <View style={styles.emojiWrap}>
        <Text style={styles.emoji}>{meal.emoji}</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name}>{meal.name}</Text>
          {selected ? <Text style={styles.selectedMark}>Choisi</Text> : null}
        </View>
        <Text style={styles.description}>{meal.description}</Text>
        <View style={styles.metaRow}>
          {meal.caloriesLabel ? <Text style={styles.metaText}>{meal.caloriesLabel}</Text> : null}
          {meal.priceLabel ? <Text style={styles.metaText}>{meal.priceLabel}</Text> : null}
        </View>
        <View style={styles.tagsRow}>
          {meal.tags.map((tag) => (
            <View key={tag.id} style={[styles.tag, { backgroundColor: tagToneStyles[tag.tone].backgroundColor }]}>
              <Text style={[styles.tagLabel, { color: tagToneStyles[tag.tone].color }]}>{tag.label}</Text>
            </View>
          ))}
        </View>
      </View>
      {selected ? <View style={styles.selectionHalo} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: spacing[3],
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing[4],
    position: 'relative',
  },
  cardSelected: {
    borderColor: colors.brand[600],
    backgroundColor: colors.brand[50],
  },
  emojiWrap: {
    width: 56,
    height: 56,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 28,
  },
  content: {
    flex: 1,
    gap: spacing[2],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing[2],
  },
  name: {
    ...typography.textStyles.subtitle,
    fontFamily: typography.fontFamilies.heading,
    color: colors.text,
    flex: 1,
  },
  selectedMark: {
    ...typography.textStyles.label,
    color: colors.brand[700],
  },
  selectionHalo: {
    position: 'absolute',
    inset: 0,
    borderRadius: radii.lg,
    borderWidth: 2,
    borderColor: colors.brand[100],
  },
  description: {
    ...typography.textStyles.body,
    color: colors.mutedText,
    fontSize: 13,
    lineHeight: 18,
  },
  metaRow: {
    flexDirection: 'row',
    gap: spacing[3],
  },
  metaText: {
    ...typography.textStyles.label,
    color: colors.mutedText,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[2],
  },
  tag: {
    borderRadius: radii.pill,
    paddingHorizontal: spacing[2],
    paddingVertical: spacing[1],
  },
  tagLabel: {
    ...typography.textStyles.label,
  },
});
