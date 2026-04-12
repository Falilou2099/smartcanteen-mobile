import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing, typography } from '../theme';

type AppFontErrorScreenProps = {
  onContinue: () => void;
};

export function AppFontErrorScreen({ onContinue }: AppFontErrorScreenProps) {
  return (
    <View style={styles.container} accessibilityRole="alert">
      <Text style={styles.title}>Les polices n'ont pas pu être chargées.</Text>
      <Text style={styles.subtitle}>
        SmartCanteen peut continuer avec les polices système. Vous pouvez aussi relancer
        l'application plus tard pour retenter le chargement.
      </Text>
      <Pressable accessibilityRole="button" onPress={onContinue} style={styles.button}>
        <Text style={styles.buttonText}>Continuer sans les polices</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[4],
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
  button: {
    borderRadius: radii.pill,
    backgroundColor: colors.brand[700],
    paddingHorizontal: spacing[5],
    paddingVertical: spacing[3],
  },
  buttonText: {
    ...typography.textStyles.label,
    color: colors.surface,
  },
});
