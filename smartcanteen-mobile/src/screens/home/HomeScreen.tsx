import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation, type NavigationProp } from '@react-navigation/native';

import { EmptyState, ErrorState, LoadingState } from '../../components';
import { useAppContext } from '../../context';
import { appRoutes } from '../../services';
import { colors, radii, shadows, spacing, typography } from '../../theme';
import type { MainTabParamList, Reservation } from '../../types';
import { MainScreenHeader } from '../components/MainScreenHeader';
import { MainScreenLayout } from '../components/MainScreenLayout';

function formatReservationMeta(reservation: Reservation) {
  return `${reservation.day.weekdayLabel} ${reservation.day.dayOfMonth} ${reservation.day.monthLabel} · ${reservation.slot.label}`;
}

export function HomeScreen() {
  const navigation = useNavigation<NavigationProp<MainTabParamList>>();
  const { hasUnreadMeals, homeSummaryState, loadHomeSummary, profileState } = useAppContext();

  function handleReservePress() {
    navigation.navigate(appRoutes.tabs.reserve);
  }

  const greeting = homeSummaryState.data?.greeting ?? 'Bonjour';
  const subtitle =
    homeSummaryState.data?.subtitle ?? 'Votre cantine, simplifiée.';
  const avatarLabel = profileState.data?.initials ?? 'SC';

  return (
    <MainScreenLayout>
      <MainScreenHeader
        avatarLabel={avatarLabel}
        hasNotificationDot={hasUnreadMeals}
        showNotificationButton
        subtitle={subtitle}
        title={greeting}
      />
      <HomeStateBody onReservePress={handleReservePress} onRetry={loadHomeSummary} />
    </MainScreenLayout>
  );
}

type HomeStateBodyProps = {
  onReservePress: () => void;
  onRetry: () => Promise<unknown>;
};

function HomeStateBody({ onReservePress, onRetry }: HomeStateBodyProps) {
  const { homeSummaryState } = useAppContext();

  if (homeSummaryState.status === 'loading' && !homeSummaryState.data) {
    return (
      <LoadingState
        title="Chargement de votre accueil"
        message="Nous préparons votre prochain passage et vos indicateurs."
      />
    );
  }

  if (homeSummaryState.status === 'error') {
    return (
      <ErrorState
        title="Impossible de charger l'accueil"
        message={homeSummaryState.error ?? 'Une erreur locale est survenue.'}
        label="Réessayer"
        onPress={() => {
          void onRetry();
        }}
      />
    );
  }

  if (homeSummaryState.status === 'empty' || !homeSummaryState.data || !homeSummaryState.data.nextReservation) {
    return (
      <EmptyState
        title="Aucune réservation pour le moment"
        message="Choisissez un créneau pour voir votre prochain repas apparaître ici."
        label="Réserver un repas"
        onPress={onReservePress}
      />
    );
  }

  const summary = homeSummaryState.data;
  const nextReservation = summary.nextReservation;

  if (!nextReservation) {
    return null;
  }

  const impactStats = summary.impactStats.slice(1, 3);

  return (
    <>
      <View style={styles.nextReservationCard}>
        <View style={styles.nextReservationHeader}>
          <View style={styles.nextReservationDot} />
          <Text style={styles.nextReservationLabel}>Prochaine réservation</Text>
        </View>
        <Text style={styles.nextReservationTitle}>{nextReservation.meal.name}</Text>
        <Text style={styles.nextReservationMeta}>{formatReservationMeta(nextReservation)}</Text>
        <View style={styles.pillsRow}>
          <SummaryPill label="Créneau" value={nextReservation.slot.label} />
          <SummaryPill label="Code" value={nextReservation.pickupCode} />
          <SummaryPill label="Menu" value={nextReservation.meal.emoji} />
        </View>
      </View>

      <View style={styles.heroCard}>
        <Text style={styles.heroValue}>{summary.reservedMealsCount}</Text>
        <Text style={styles.heroLabel}>Repas sauvés</Text>
        <Text style={styles.heroSubLabel}>Une progression locale qui suit vos réservations.</Text>
      </View>

      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>Rappel</Text>
        <Text style={styles.tipText}>{summary.quickTip}</Text>
      </View>

      <View style={styles.impactGrid}>
        {impactStats.map((stat) => (
          <View key={stat.id} style={styles.impactCard}>
            <Text style={styles.impactValue}>{stat.value}</Text>
            <Text style={styles.impactLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      <Pressable accessibilityRole="button" onPress={onReservePress} style={styles.ctaButton}>
        <Text style={styles.ctaLabel}>Réserver un repas</Text>
      </Pressable>
    </>
  );
}

type SummaryPillProps = {
  label: string;
  value: string;
};

function SummaryPill({ label, value }: SummaryPillProps) {
  return (
    <View style={styles.pill}>
      <Text style={styles.pillValue}>{value}</Text>
      <Text style={styles.pillLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  nextReservationCard: {
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing[4],
    gap: spacing[2],
    ...shadows.sm,
  },
  nextReservationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
  },
  nextReservationDot: {
    width: 10,
    height: 10,
    borderRadius: radii.pill,
    backgroundColor: colors.brand[500],
  },
  nextReservationLabel: {
    ...typography.textStyles.label,
    color: colors.brand[700],
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  nextReservationTitle: {
    ...typography.textStyles.subtitle,
    fontFamily: typography.fontFamilies.heading,
    color: colors.text,
    fontSize: 18,
    lineHeight: 24,
  },
  nextReservationMeta: {
    ...typography.textStyles.body,
    color: colors.mutedText,
  },
  pillsRow: {
    flexDirection: 'row',
    gap: spacing[2],
    marginTop: spacing[1],
  },
  pill: {
    flex: 1,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
    padding: spacing[3],
    alignItems: 'center',
    gap: spacing[1],
  },
  pillValue: {
    ...typography.textStyles.subtitle,
    fontFamily: typography.fontFamilies.heading,
    color: colors.text,
  },
  pillLabel: {
    ...typography.textStyles.label,
    color: colors.mutedText,
  },
  heroCard: {
    borderRadius: radii.lg,
    backgroundColor: colors.brand[50],
    borderWidth: 1,
    borderColor: colors.brand[100],
    padding: spacing[5],
    alignItems: 'center',
    gap: spacing[1],
  },
  heroValue: {
    ...typography.textStyles.title,
    color: colors.brand[700],
    fontSize: 44,
    lineHeight: 48,
  },
  heroLabel: {
    ...typography.textStyles.subtitle,
    fontFamily: typography.fontFamilies.heading,
    color: colors.brand[700],
  },
  heroSubLabel: {
    ...typography.textStyles.label,
    color: colors.mutedText,
    textAlign: 'center',
  },
  tipCard: {
    borderRadius: radii.lg,
    backgroundColor: colors.amber[50],
    borderWidth: 1,
    borderColor: colors.amber[100],
    padding: spacing[4],
    gap: spacing[2],
  },
  tipTitle: {
    ...typography.textStyles.subtitle,
    fontFamily: typography.fontFamilies.heading,
    color: colors.amber[500],
  },
  tipText: {
    ...typography.textStyles.body,
    color: colors.text,
  },
  impactGrid: {
    flexDirection: 'row',
    gap: spacing[2],
  },
  impactCard: {
    flex: 1,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing[4],
    alignItems: 'center',
    gap: spacing[1],
  },
  impactValue: {
    ...typography.textStyles.title,
    fontSize: 24,
    lineHeight: 28,
  },
  impactLabel: {
    ...typography.textStyles.label,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    textAlign: 'center',
  },
  ctaButton: {
    borderRadius: radii.md,
    backgroundColor: colors.brand[600],
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing[3],
    ...shadows.sm,
  },
  ctaLabel: {
    ...typography.textStyles.subtitle,
    color: colors.surface,
  },
});
