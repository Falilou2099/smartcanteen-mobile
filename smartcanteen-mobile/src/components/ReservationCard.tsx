import { StyleSheet, Text, View } from 'react-native';

import type { Reservation } from '../types';
import { colors, radii, spacing, typography } from '../theme';

type ReservationCardProps = {
  reservation: Reservation;
};

const statusLabels = {
  upcoming: 'Confirmé',
  completed: 'Terminé',
  cancelled: 'Annulé',
} as const;

const statusStyles = {
  upcoming: { backgroundColor: colors.brand[50], color: colors.brand[700] },
  completed: { backgroundColor: colors.slate[100], color: colors.slate[600] },
  cancelled: { backgroundColor: colors.red[50], color: colors.red[500] },
} as const;

export function ReservationCard({ reservation }: ReservationCardProps) {
  return (
    <View style={[styles.card, reservation.isUnread && styles.cardUnread]}>
      <View style={styles.emojiWrap}>
        <Text style={styles.emoji}>{reservation.meal.emoji}</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.name}>{reservation.meal.name}</Text>
          <View
            style={[
              styles.badge,
              { backgroundColor: statusStyles[reservation.status].backgroundColor },
            ]}
          >
            <Text style={[styles.badgeLabel, { color: statusStyles[reservation.status].color }]}>
              {statusLabels[reservation.status]}
            </Text>
          </View>
        </View>
        <Text style={styles.meta}>
          {reservation.day.weekdayLabel} {reservation.day.dayOfMonth} {reservation.day.monthLabel} ·{' '}
          {reservation.slot.label}
        </Text>
        <Text style={styles.meta}>Code retrait: {reservation.pickupCode}</Text>
      </View>
    </View>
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
  },
  cardUnread: {
    borderColor: colors.brand[600],
    backgroundColor: colors.brand[50],
  },
  emojiWrap: {
    width: 52,
    height: 52,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 26,
  },
  content: {
    flex: 1,
    gap: spacing[1],
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing[2],
  },
  name: {
    ...typography.textStyles.subtitle,
    fontFamily: typography.fontFamilies.heading,
    flex: 1,
  },
  meta: {
    ...typography.textStyles.body,
    color: colors.mutedText,
    fontSize: 13,
    lineHeight: 18,
  },
  badge: {
    borderRadius: radii.pill,
    paddingHorizontal: spacing[2],
    paddingVertical: spacing[1],
    alignSelf: 'flex-start',
  },
  badgeLabel: {
    ...typography.textStyles.label,
  },
});
