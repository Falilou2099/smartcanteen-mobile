import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  useIsFocused,
  useNavigation,
  useRoute,
  type NavigationProp,
  type RouteProp,
} from '@react-navigation/native';

import { EmptyState, ErrorState, FilterChip, LoadingState, ReservationCard } from '../../components';
import { useAppContext } from '../../context';
import { appRoutes } from '../../services';
import { spacing } from '../../theme';
import type { MainTabParamList, MealFilterCategory, Reservation } from '../../types';
import { MainScreenScaffold } from '../components/MainScreenScaffold';

const mealFilters: Array<{ label: string; category: MealFilterCategory }> = [
  { label: 'Tous', category: 'all' },
  { label: 'À venir', category: 'upcoming' },
  { label: 'Passés', category: 'completed' },
  { label: 'Annulés', category: 'cancelled' },
];

export function MealsScreen() {
  const isFocused = useIsFocused();
  const navigation = useNavigation<NavigationProp<MainTabParamList>>();
  const route = useRoute<RouteProp<MainTabParamList, typeof appRoutes.tabs.meals>>();
  const { clearUnreadMeals, hasUnreadMeals, loadMeals, mealsState, getFilteredReservations, profileState } =
    useAppContext();
  const [selectedFilter, setSelectedFilter] = useState<MealFilterCategory>('all');

  useEffect(() => {
    if (isFocused && hasUnreadMeals) {
      void clearUnreadMeals();
    }
  }, [clearUnreadMeals, hasUnreadMeals, isFocused]);

  useEffect(() => {
    if (!isFocused || !route.params?.revealToken) {
      return;
    }

    setSelectedFilter(route.params.revealFilter ?? 'upcoming');
    navigation.setParams({
      revealFilter: undefined,
      revealToken: undefined,
    });
  }, [isFocused, navigation, route.params?.revealFilter, route.params?.revealToken]);

  const avatarLabel = profileState.data?.initials ?? 'SC';

  return (
    <MainScreenScaffold
      avatarLabel={avatarLabel}
      subtitle="Historique et réservations à venir"
      title="Mes repas"
    >
      {mealsState.status === 'loading' && !mealsState.data ? (
        <LoadingState
          title="Chargement de vos repas"
          message="Les réservations locales sont en cours de récupération."
        />
      ) : mealsState.status === 'error' ? (
        <ErrorState
          title="Impossible de charger vos repas"
          message={mealsState.error ?? 'Une erreur locale est survenue.'}
          label="Réessayer"
          onPress={() => {
            void loadMeals();
          }}
        />
      ) : mealsState.status === 'empty' || !mealsState.data ? (
        <EmptyState
          title="Aucun repas enregistré"
          message="Vos prochaines réservations apparaîtront ici."
        />
      ) : (
        <MealsList
          reservations={getFilteredReservations({ category: selectedFilter })}
          selectedFilter={selectedFilter}
          setSelectedFilter={setSelectedFilter}
        />
      )}
    </MainScreenScaffold>
  );
}

type MealsListProps = {
  reservations: Reservation[];
  selectedFilter: MealFilterCategory;
  setSelectedFilter: (value: MealFilterCategory) => void;
};

function MealsList({ reservations, selectedFilter, setSelectedFilter }: MealsListProps) {
  return (
    <View style={styles.content}>
      <View style={styles.filterRow}>
        {mealFilters.map((filter) => (
          <FilterChip
            key={filter.category}
            label={filter.label}
            onPress={() => setSelectedFilter(filter.category)}
            selected={filter.category === selectedFilter}
          />
        ))}
      </View>

      <View style={styles.list}>
        {reservations.length === 0 ? (
          <EmptyState
            title="Aucun repas pour ce filtre"
            message="Essayez une autre catégorie pour retrouver vos réservations."
          />
        ) : (
          reservations.map((reservation) => (
            <ReservationCard key={reservation.id} reservation={reservation} />
          ))
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing[4],
  },
  filterRow: {
    flexDirection: 'row',
    gap: spacing[2],
  },
  list: {
    gap: spacing[2],
  },
});
