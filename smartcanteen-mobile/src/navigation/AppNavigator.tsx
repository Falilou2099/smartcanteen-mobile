import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { MainTabParamList, ProfileStackParamList } from '../types/navigation';
import { colors, spacing, typography } from '../theme';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import { ProfileHomeScreen } from '../screens/profile/ProfileHomeScreen';
import { ProfileDetailScreen } from '../screens/profile/ProfileDetailScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createNativeStackNavigator<ProfileStackParamList>();

function ProfileStackNavigator() {
  return (
    <Stack.Navigator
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
        name="ProfileHome"
        component={ProfileHomeScreen}
        options={{ title: 'Votre profil' }}
      />
      <Stack.Screen
        name="PersonalInfo"
        children={() => (
          <ProfileDetailScreen
            title="Informations personnelles"
            description="Détails du compte, de l'identité et des coordonnées."
          />
        )}
        options={{ title: 'Informations' }}
      />
      <Stack.Screen
        name="MealPreferences"
        children={() => (
          <ProfileDetailScreen
            title="Préférences de repas"
            description="Gestion des régimes, allergies et préférences."
          />
        )}
        options={{ title: 'Préférences' }}
      />
      <Stack.Screen
        name="Notifications"
        children={() => (
          <ProfileDetailScreen
            title="Notifications"
            description="Réglages des alertes pour les réservations et les repas."
          />
        )}
        options={{ title: 'Notifications' }}
      />
      <Stack.Screen
        name="HelpCenter"
        children={() => (
          <ProfileDetailScreen
            title="Aide et support"
            description="Accès rapide aux réponses et au support."
          />
        )}
        options={{ title: 'Aide' }}
      />
      <Stack.Screen
        name="About"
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

export function AppNavigator() {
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
        name="Home"
        children={() => (
          <PlaceholderScreen
            title="Bienvenue sur SmartCanteen"
            description="La base de navigation est prête pour les parcours repas."
          />
        )}
        options={{ tabBarLabel: 'Accueil' }}
      />
      <Tab.Screen
        name="Reserve"
        children={() => (
          <PlaceholderScreen
            title="Réservations"
            description="Les parcours de réservation seront branchés ici."
          />
        )}
        options={{ tabBarLabel: 'Réserver' }}
      />
      <Tab.Screen
        name="Meals"
        children={() => (
          <PlaceholderScreen
            title="Historique des repas"
            description="Historique, commandes et suivi des repas."
          />
        )}
        options={{ tabBarLabel: 'Mes repas' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStackNavigator}
        options={{ tabBarLabel: 'Profil' }}
      />
    </Tab.Navigator>
  );
}
