import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Reservation } from '../../types';
import { colors, radii, spacing, typography } from '../../theme';

type ReservationSuccessModalProps = {
  reservation: Reservation | null;
  onClose: () => void;
};

function formatReservationDate(reservation: Reservation) {
  return `${reservation.day.weekdayLabel} ${reservation.day.dayOfMonth} ${reservation.day.monthLabel}`;
}

export function ReservationSuccessModal({
  reservation,
  onClose,
}: ReservationSuccessModalProps) {
  return (
    <Modal animationType="fade" visible={Boolean(reservation)}>
      <View style={styles.overlay} testID="success-overlay">
        <View style={styles.panel} testID="success-panel">
          <View style={styles.content}>
            <View style={styles.iconWrap}>
              <View style={styles.iconCircle}>
                <View style={styles.checkShort} />
                <View style={styles.checkLong} />
              </View>
            </View>
            <Text style={styles.title}>Réservation confirmée</Text>
            <Text style={styles.subtitle}>
              {reservation
                ? 'Votre repas est réservé. Un rappel simulé sera affiché avant le retrait.'
                : ''}
            </Text>
            {reservation ? (
              <View style={styles.detailCard}>
                <DetailRow label="Date" value={formatReservationDate(reservation)} />
                <DetailRow
                  label="Créneau"
                  value={reservation.slot.label}
                  testID="success-detail-slot"
                />
                <DetailRow
                  label="Menu"
                  value={reservation.meal.name}
                  testID="success-detail-meal"
                />
                <DetailRow label="Code" value={reservation.pickupCode} />
              </View>
            ) : null}
          </View>
          <Pressable accessibilityRole="button" onPress={onClose} style={styles.button}>
            <Text style={styles.buttonLabel}>Voir mes repas</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

type DetailRowProps = {
  label: string;
  value: string;
  testID?: string;
};

function DetailRow({ label, value, testID }: DetailRowProps) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue} testID={testID}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.97)',
  },
  panel: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    paddingHorizontal: spacing[5],
    paddingVertical: spacing[6],
  },
  content: {
    alignItems: 'center',
    gap: spacing[4],
  },
  iconWrap: {
    paddingTop: spacing[2],
  },
  iconCircle: {
    width: 76,
    height: 76,
    borderRadius: radii.pill,
    backgroundColor: colors.brand[50],
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  checkShort: {
    position: 'absolute',
    width: 6,
    height: 18,
    borderRadius: radii.pill,
    backgroundColor: colors.brand[600],
    transform: [{ rotate: '-45deg' }],
    left: 28,
    top: 31,
  },
  checkLong: {
    position: 'absolute',
    width: 6,
    height: 30,
    borderRadius: radii.pill,
    backgroundColor: colors.brand[600],
    transform: [{ rotate: '45deg' }],
    left: 40,
    top: 20,
  },
  title: {
    ...typography.textStyles.title,
    fontSize: 24,
    lineHeight: 30,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.textStyles.body,
    color: colors.mutedText,
    textAlign: 'center',
  },
  detailCard: {
    width: '100%',
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceMuted,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
    gap: spacing[2],
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing[3],
  },
  detailLabel: {
    ...typography.textStyles.body,
    color: colors.mutedText,
  },
  detailValue: {
    ...typography.textStyles.subtitle,
    color: colors.text,
    fontFamily: typography.fontFamilies.heading,
    flexShrink: 1,
    textAlign: 'right',
  },
  button: {
    width: '100%',
    borderRadius: radii.md,
    backgroundColor: colors.brand[600],
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing[3],
    marginTop: spacing[6],
  },
  buttonLabel: {
    ...typography.textStyles.subtitle,
    color: colors.surface,
  },
});
