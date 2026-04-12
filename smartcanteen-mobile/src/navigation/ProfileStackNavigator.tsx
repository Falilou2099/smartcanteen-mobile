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
          <ProfileDetailScreen
            title="Informations personnelles"
            description="Détails du compte, de l'identité et des coordonnées."
          />
        )}
        options={{ title: 'Informations' }}
      />
      <Stack.Screen
        name={appRoutes.profile.mealPreferences}
        children={() => (
          <ProfileDetailScreen
            title="Préférences de repas"
            description="Gestion des régimes, allergies et préférences."
          />
        )}
        options={{ title: 'Préférences' }}
      />
      <Stack.Screen
        name={appRoutes.profile.notifications}
        children={() => (
          <ProfileDetailScreen
            title="Notifications"
            description="Réglages des alertes pour les réservations et les repas."
          />
        )}
        options={{ title: 'Notifications' }}
      />
      <Stack.Screen
        name={appRoutes.profile.helpCenter}
        children={() => (
          <ProfileDetailScreen
            title="Aide et support"
            description="Accès rapide aux réponses et au support."
          />
        )}
        options={{ title: 'Aide' }}
      />
      <Stack.Screen
        name={appRoutes.profile.about}
        children={() => (
          <ProfileDetailScreen
            title="À propos"
            description="Informations produit et version de l'application."
          />
        )}
        options={{ title: 'À propos' }}
      />
    </Stack.Navigator>
  );
}
