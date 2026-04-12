import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation, type NavigationProp } from '@react-navigation/native';

import {
  DayChip,
  EmptyState,
  ErrorState,
  InfoBanner,
  LoadingState,
  MealOptionCard,
  SlotChip,
} from '../../components';
import { useAppContext } from '../../context';
import { appRoutes } from '../../services';
import { colors, radii, shadows, spacing, typography } from '../../theme';
import type { MainTabParamList, Reservation, ReservationOptionsData } from '../../types';
import { MainScreenHeader } from '../components/MainScreenHeader';
import { MainScreenLayout } from '../components/MainScreenLayout';
import { ReservationSuccessModal } from '../components/ReservationSuccessModal';

function ensureSelection(currentValue: string | null, items: { id: string }[]) {
  if (currentValue && items.some((item) => item.id === currentValue)) {
    return currentValue;
  }

  return items[0]?.id ?? null;
}

export function ReserveScreen() {
  const navigation = useNavigation<NavigationProp<MainTabParamList>>();
  const { profileState, reservationOptionsState, loadReservationOptions, submitReservation } =
    useAppContext();
  const [selectedDayId, setSelectedDayId] = useState<string | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [selectedMealId, setSelectedMealId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedReservation, setConfirmedReservation] = useState<Reservation | null>(null);

  useEffect(() => {
    if (!reservationOptionsState.data) {
      return;
    }

    setSelectedDayId((current) =>
      ensureSelection(current, reservationOptionsState.data!.days),
    );
    setSelectedSlotId((current) =>
      ensureSelection(current, reservationOptionsState.data!.slots),
    );
    setSelectedMealId((current) =>
      ensureSelection(current, reservationOptionsState.data!.mealOptions),
    );
  }, [reservationOptionsState.data]);

  async function handleConfirmReservation() {
    if (!selectedDayId || !selectedSlotId || !selectedMealId) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const createdReservation = await submitReservation({
      dayId: selectedDayId,
      slotId: selectedSlotId,
      mealOptionId: selectedMealId,
    });

    setIsSubmitting(false);

    if (!createdReservation) {
      setSubmitError('La réservation n’a pas pu être confirmée. Réessayez.');
      return;
    }

    setConfirmedReservation(createdReservation);
  }

  function handleCloseSuccessModal() {
    setConfirmedReservation(null);
    navigation.navigate(appRoutes.tabs.meals);
  }

  const avatarLabel = profileState.data?.initials ?? 'SC';

  return (
    <MainScreenLayout>
      <MainScreenHeader
        avatarLabel={avatarLabel}
        subtitle="Choisissez votre jour, créneau et menu"
        title="Réserver un repas"
      />
      <ReserveStateBody
        isSubmitting={isSubmitting}
        onConfirm={handleConfirmReservation}
        onRetry={loadReservationOptions}
        selectedDayId={selectedDayId}
        selectedMealId={selectedMealId}
        selectedSlotId={selectedSlotId}
        setSelectedDayId={setSelectedDayId}
        setSelectedMealId={setSelectedMealId}
        setSelectedSlotId={setSelectedSlotId}
        submitError={submitError}
      />
      <ReservationSuccessModal
        reservation={confirmedReservation}
        onClose={handleCloseSuccessModal}
      />
    </MainScreenLayout>
  );
}

type ReserveStateBodyProps = {
  selectedDayId: string | null;
  selectedSlotId: string | null;
  selectedMealId: string | null;
  setSelectedDayId: (value: string) => void;
  setSelectedSlotId: (value: string) => void;
  setSelectedMealId: (value: string) => void;
  isSubmitting: boolean;
  submitError: string | null;
  onConfirm: () => Promise<void>;
  onRetry: () => Promise<unknown>;
};

function ReserveStateBody({
  selectedDayId,
  selectedMealId,
  selectedSlotId,
  setSelectedDayId,
  setSelectedMealId,
  setSelectedSlotId,
  isSubmitting,
  submitError,
  onConfirm,
  onRetry,
}: ReserveStateBodyProps) {
  const { reservationOptionsState } = useAppContext();

  if (reservationOptionsState.status === 'loading' && !reservationOptionsState.data) {
    return (
      <LoadingState
        title="Chargement des réservations"
        message="Les prochains services sont en cours de préparation."
      />
    );
  }

  if (reservationOptionsState.status === 'error') {
    return (
      <ErrorState
        title="Impossible de charger les options"
        message={reservationOptionsState.error ?? 'Une erreur locale est survenue.'}
        label="Réessayer"
        onPress={() => {
          void onRetry();
        }}
      />
    );
  }

  if (reservationOptionsState.status === 'empty' || !reservationOptionsState.data) {
    return (
      <EmptyState
        title="Aucun service ouvert"
        message="Les prochaines disponibilités apparaîtront ici."
        label="Réessayer"
        onPress={() => {
          void onRetry();
        }}
      />
    );
  }

  const options = reservationOptionsState.data;
  const isConfirmDisabled =
    !selectedDayId || !selectedSlotId || !selectedMealId || isSubmitting;

  return (
    <>
      <View style={styles.section}>
        <View style={styles.dayRow}>
          {options.days.map((day) => (
            <DayChip
              key={day.id}
              day={day}
              onPress={() => setSelectedDayId(day.id)}
              selected={day.id === selectedDayId}
            />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Créneau</Text>
        <View style={styles.slotRow}>
          {options.slots.map((slot) => (
            <SlotChip
              key={slot.id}
              onPress={() => setSelectedSlotId(slot.id)}
              selected={slot.id === selectedSlotId}
              slot={slot}
            />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Menu</Text>
        <View style={styles.mealsList}>
          {options.mealOptions.map((meal) => (
            <MealOptionCard
              key={meal.id}
              meal={meal}
              onPress={() => setSelectedMealId(meal.id)}
              selected={meal.id === selectedMealId}
            />
          ))}
        </View>
      </View>

      <InfoBanner banner={options.infoBanner} />

      {submitError ? (
        <View style={styles.submitErrorCard}>
          <Text style={styles.submitErrorText}>{submitError}</Text>
        </View>
      ) : null}

      <Pressable
        accessibilityRole="button"
        disabled={isConfirmDisabled}
        onPress={() => {
          void onConfirm();
        }}
        style={[styles.confirmButton, isConfirmDisabled && styles.confirmButtonDisabled]}
      >
        <Text style={styles.confirmButtonLabel}>
          {isSubmitting ? 'Confirmation en cours...' : 'Confirmer la réservation'}
        </Text>
      </Pressable>
    </>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: spacing[3],
  },
  sectionTitle: {
    ...typography.textStyles.subtitle,
    fontFamily: typography.fontFamilies.heading,
    color: colors.text,
  },
  dayRow: {
    flexDirection: 'row',
    gap: spacing[2],
  },
  slotRow: {
    flexDirection: 'row',
    gap: spacing[2],
  },
  mealsList: {
    gap: spacing[2],
  },
  submitErrorCard: {
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.red[100],
    backgroundColor: colors.red[50],
    padding: spacing[3],
  },
  submitErrorText: {
    ...typography.textStyles.body,
    color: colors.red[500],
  },
  confirmButton: {
    borderRadius: radii.md,
    backgroundColor: colors.brand[600],
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing[3],
    ...shadows.sm,
  },
  confirmButtonDisabled: {
    backgroundColor: colors.slate[300],
    shadowOpacity: 0,
    elevation: 0,
  },
  confirmButtonLabel: {
    ...typography.textStyles.subtitle,
    color: colors.surface,
  },
});
