import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '../theme';

export function AppLoadingScreen() {
  return (
    <View style={styles.container} accessibilityRole="progressbar">
      <ActivityIndicator color={colors.brand[700]} />
      <Text style={styles.title}>Chargement de SmartCanteen</Text>
      <Text style={styles.subtitle}>Préparation de la navigation et des polices.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[3],
    backgroundColor: colors.background,
    padding: spacing[6],
  },
  title: {
    ...typography.textStyles.title,
    fontSize: 22,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.textStyles.body,
    color: colors.mutedText,
    textAlign: 'center',
  },
});
