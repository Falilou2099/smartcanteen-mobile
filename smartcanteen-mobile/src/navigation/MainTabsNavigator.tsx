import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { useMealsIndicator } from '../hooks';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import { colors, spacing, typography } from '../theme';
import { appRoutes } from '../services';
import { mainTabLabels } from '../data';
import { ProfileStackNavigator } from './ProfileStackNavigator';
import type { MainTabParamList } from '../types/navigation';

const Tab = createBottomTabNavigator<MainTabParamList>();

export function MainTabsNavigator() {
  const { unreadReservationsCount } = useMealsIndicator();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.brand[700],
        tabBarInactiveTintColor: colors.slate[500],
        tabBarLabelStyle: {
          fontFamily: typography.fontFamilies.medium,
          fontSize: 12,
          marginBottom: spacing[1],
        },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.slate[200],
          borderTopWidth: 1,
          height: 64,
          paddingTop: spacing[2],
          paddingBottom: spacing[1],
          shadowColor: colors.slate[900],
          shadowOpacity: 0.08,
          shadowOffset: { width: 0, height: -6 },
          shadowRadius: 14,
          elevation: 10,
        },
      }}
    >
      <Tab.Screen
        name={appRoutes.tabs.home}
        children={() => (
          <PlaceholderScreen
            title="Bienvenue sur SmartCanteen"
            description="La base de navigation est prête pour les parcours repas."
          />
        )}
        options={{ tabBarLabel: mainTabLabels.home }}
      />
      <Tab.Screen
        name={appRoutes.tabs.reserve}
        children={() => (
          <PlaceholderScreen
            title="Réservations"
            description="Les parcours de réservation seront branchés ici."
          />
        )}
        options={{ tabBarLabel: mainTabLabels.reserve }}
      />
      <Tab.Screen
        name={appRoutes.tabs.meals}
        children={() => (
          <PlaceholderScreen
            title="Historique des repas"
            description="Historique, commandes et suivi des repas."
          />
        )}
        options={{
          tabBarLabel: mainTabLabels.meals,
          tabBarBadge: unreadReservationsCount > 0 ? unreadReservationsCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: colors.red[400],
            color: colors.surface,
            fontFamily: typography.fontFamilies.medium,
          },
        }}
      />
      <Tab.Screen
        name={appRoutes.tabs.profile}
        component={ProfileStackNavigator}
        options={{ tabBarLabel: mainTabLabels.profile }}
      />
    </Tab.Navigator>
  );
}
