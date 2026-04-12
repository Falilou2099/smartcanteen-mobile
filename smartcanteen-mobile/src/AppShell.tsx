import { useEffect, useState } from 'react';
import { useFonts } from 'expo-font';
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { Sora_400Regular, Sora_600SemiBold } from '@expo-google-fonts/sora';
import { NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppFontErrorScreen, AppLoadingScreen } from './components';
import { AppProvider } from './context';
import { AppNavigator } from './navigation/AppNavigator';
import { colors } from './theme';

export default function AppShell() {
  const [fontsLoaded, fontsError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Sora_400Regular,
    Sora_600SemiBold,
  });
  const [continueWithoutFonts, setContinueWithoutFonts] = useState(false);

  useEffect(() => {
    if (fontsLoaded) {
      setContinueWithoutFonts(false);
    }
  }, [fontsLoaded]);

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.background }}>
      <SafeAreaProvider>
        <AppProvider>
          {fontsLoaded || continueWithoutFonts ? (
            <NavigationContainer>
              <AppNavigator />
            </NavigationContainer>
          ) : fontsError ? (
            <AppFontErrorScreen onContinue={() => setContinueWithoutFonts(true)} />
          ) : (
            <AppLoadingScreen />
          )}
        </AppProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
