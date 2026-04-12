import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { profileRouteTitles } from '../data';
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
        options={{ title: profileRouteTitles[appRoutes.profile.home] }}
      />
      <Stack.Screen
        name={appRoutes.profile.allergensAndDiets}
        children={() => (
          <ProfileDetailScreen screenKey="allergensAndDiets" />
        )}
        options={{ title: profileRouteTitles[appRoutes.profile.allergensAndDiets] }}
      />
      <Stack.Screen
        name={appRoutes.profile.notifications}
        children={() => <ProfileDetailScreen screenKey="notifications" />}
        options={{ title: profileRouteTitles[appRoutes.profile.notifications] }}
      />
      <Stack.Screen
        name={appRoutes.profile.payment}
        children={() => <ProfileDetailScreen screenKey="payment" />}
        options={{ title: profileRouteTitles[appRoutes.profile.payment] }}
      />
      <Stack.Screen
        name={appRoutes.profile.helpFaq}
        children={() => <ProfileDetailScreen screenKey="helpFaq" />}
        options={{ title: profileRouteTitles[appRoutes.profile.helpFaq] }}
      />
      <Stack.Screen
        name={appRoutes.profile.termsOfUse}
        children={() => <ProfileDetailScreen screenKey="termsOfUse" />}
        options={{ title: profileRouteTitles[appRoutes.profile.termsOfUse] }}
      />
    </Stack.Navigator>
  );
}
