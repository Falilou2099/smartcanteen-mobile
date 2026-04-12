import { useAppContext } from '../context';

export function useMealsIndicator() {
  const { clearUnreadMeals, hasUnreadMeals, unreadReservationsCount } = useAppContext();

  return {
    hasUnreadMeals,
    unreadReservationsCount,
    clearUnreadMeals,
  };
}
