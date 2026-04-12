import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { TabBarIcon } from '../components';
import { useMealsIndicator } from '../hooks';
import { HomeScreen, MealsScreen, ReserveScreen } from '../screens';
import { colors, spacing, typography } from '../theme';
import { appRoutes } from '../services';
import { mainTabLabels } from '../data';
import { ProfileStackNavigator } from './ProfileStackNavigator';
import type { MainTabParamList } from '../types/navigation';

const Tab = createBottomTabNavigator<MainTabParamList>();

export function MainTabsNavigator() {
  const { hasUnreadMeals } = useMealsIndicator();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.brand[700],
        tabBarInactiveTintColor: colors.slate[500],
        tabBarLabelStyle: {
          fontFamily: typography.fontFamilies.medium,
          fontSize: 11,
          marginBottom: spacing[1],
        },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.slate[200],
          borderTopWidth: 1,
          height: 72,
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
        component={HomeScreen}
        options={{
          tabBarLabel: mainTabLabels.home,
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon color={color} focused={focused} name="home" />
          ),
        }}
      />
      <Tab.Screen
        name={appRoutes.tabs.reserve}
        component={ReserveScreen}
        options={{
          tabBarLabel: mainTabLabels.reserve,
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon color={color} focused={focused} name="reserve" />
          ),
        }}
      />
      <Tab.Screen
        name={appRoutes.tabs.meals}
        component={MealsScreen}
        options={{
          tabBarLabel: mainTabLabels.meals,
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon
              color={color}
              focused={focused}
              name="meals"
              showDot={hasUnreadMeals && !focused}
            />
          ),
        }}
      />
      <Tab.Screen
        name={appRoutes.tabs.profile}
        component={ProfileStackNavigator}
        options={{
          tabBarLabel: mainTabLabels.profile,
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon color={color} focused={focused} name="profile" />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
