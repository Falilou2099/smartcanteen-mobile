import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { LoginScreen } from '../screens';
import { appRoutes } from '../services';
import { colors } from '../theme';
import type { AuthStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthNavigator() {
  return (
    <Stack.Navigator
      initialRouteName={appRoutes.auth.login}
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Stack.Screen name={appRoutes.auth.login} component={LoginScreen} />
    </Stack.Navigator>
  );
}
