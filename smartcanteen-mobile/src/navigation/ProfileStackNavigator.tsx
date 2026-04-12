import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ProfileDetailScreen } from '../screens/profile/ProfileDetailScreen';
import { ProfileHomeScreen } from '../screens/profile/ProfileHomeScreen';
import { colors, typography } from '../theme';
import { appRoutes } from '../services';
import type { ProfileStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<ProfileStackParamList>();

export function ProfileStackNavigator() {
  return (
    <Stack.Navigator
      initialRouteName={appRoutes.profile.home}
      screenOptions={{
        headerTitleStyle: {
          fontFamily: typography.fontFamilies.heading,
          fontSize: 18,
        },
        headerShadowVisible: false,
        headerStyle: {
          backgroundColor: colors.surface,
        },
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Stack.Screen
        name={appRoutes.profile.home}
        component={ProfileHomeScreen}
        options={{ title: 'Votre profil' }}
      />
      <Stack.Screen
        name={appRoutes.profile.personalInfo}
        children={() => (
          <ProfileDetailScreen screenKey="personalInfo" />
        )}
        options={{ title: 'Informations' }}
      />
      <Stack.Screen
        name={appRoutes.profile.mealPreferences}
        children={() => (
          <ProfileDetailScreen screenKey="mealPreferences" />
        )}
        options={{ title: 'Préférences' }}
      />
      <Stack.Screen
        name={appRoutes.profile.notifications}
        children={() => <ProfileDetailScreen screenKey="notifications" />}
        options={{ title: 'Notifications' }}
      />
      <Stack.Screen
        name={appRoutes.profile.helpCenter}
        children={() => <ProfileDetailScreen screenKey="helpCenter" />}
        options={{ title: 'Aide' }}
      />
      <Stack.Screen
        name={appRoutes.profile.about}
        children={() => <ProfileDetailScreen screenKey="about" />}
        options={{ title: 'À propos' }}
      />
    </Stack.Navigator>
  );
}
